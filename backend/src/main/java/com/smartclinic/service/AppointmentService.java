package com.smartclinic.service;

import com.smartclinic.dto.AppointmentRequest;
import com.smartclinic.entity.Appointment;
import com.smartclinic.entity.Doctor;
import com.smartclinic.entity.Patient;
import com.smartclinic.repository.AppointmentRepository;
import com.smartclinic.repository.DoctorRepository;
import com.smartclinic.repository.PatientRepository;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.NoSuchElementException;

@Service
public class AppointmentService {

    private final AppointmentRepository appointments;
    private final DoctorRepository doctors;
    private final PatientRepository patients;

    private static final List<String> ACTIVE_STATUSES =
            List.of("BOOKED", "CONFIRMED");

    public AppointmentService(
            AppointmentRepository appointments,
            DoctorRepository doctors,
            PatientRepository patients) {

        this.appointments = appointments;
        this.doctors = doctors;
        this.patients = patients;
    }

    private Authentication getAuthentication() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null ||
                !authentication.isAuthenticated() ||
                "anonymousUser".equals(authentication.getPrincipal())) {

            throw new AccessDeniedException("Authentication required");
        }

        return authentication;
    }

    private String getAuthenticatedEmail() {
        return getAuthentication().getName();
    }

    private boolean hasRole(String role) {

        return getAuthentication().getAuthorities().stream()
                .anyMatch(authority ->
                        authority.getAuthority().equals("ROLE_" + role));
    }

    private void requireRole(String role) {

        if (!hasRole(role) && !hasRole("ADMIN")) {
            throw new AccessDeniedException(
                    "You are not authorized to access this resource"
            );
        }
    }

    // Patient books appointment
    @Transactional
    public Appointment book(AppointmentRequest request) {

        requireRole("PATIENT");

        Doctor doctor = doctors.findById(request.doctorId())
                .orElseThrow(() ->
                        new NoSuchElementException("Doctor not found"));

        if (!doctor.isApproved() || !doctor.isActive()) {
            throw new IllegalStateException(
                    "Doctor is currently unavailable"
            );
        }

        Patient patient = patients.findByEmail(getAuthenticatedEmail())
                .orElseThrow(() ->
                        new NoSuchElementException("Patient account not found"));

        if (appointments.existsByDoctorIdAndAppointmentTimeAndStatusIn(
                doctor.getId(),
                request.appointmentTime(),
                ACTIVE_STATUSES)) {

            throw new IllegalStateException(
                    "This time slot is already booked"
            );
        }

        Appointment appointment = new Appointment();

        appointment.setDoctor(doctor);
        appointment.setPatient(patient);
        appointment.setAppointmentTime(request.appointmentTime());
        appointment.setReason(request.reason());
        appointment.setStatus("BOOKED");

        return appointments.saveAndFlush(appointment);
    }

    // Doctor views appointments for a selected date
    @Transactional(readOnly = true)
    public List<Appointment> forDoctorOnDate(
            Long doctorId,
            LocalDate date) {

        requireRole("DOCTOR");

        if (!hasRole("ADMIN")) {

            Doctor doctor = doctors.findByEmail(getAuthenticatedEmail())
                    .orElseThrow(() ->
                            new NoSuchElementException("Doctor not found"));

            if (!doctor.getId().equals(doctorId)) {
                throw new AccessDeniedException(
                        "You can only view your own appointments"
                );
            }
        }

        return appointments.findByDoctorIdAndAppointmentTimeBetween(
                doctorId,
                date.atStartOfDay(),
                date.plusDays(1).atStartOfDay()
        );
    }

    // Patient views appointment history
    @Transactional(readOnly = true)
    public List<Appointment> forPatient(Long patientId) {

        requireRole("PATIENT");

        if (!hasRole("ADMIN")) {

            Patient patient = patients.findByEmail(getAuthenticatedEmail())
                    .orElseThrow(() ->
                            new NoSuchElementException("Patient not found"));

            if (!patient.getId().equals(patientId)) {
                throw new AccessDeniedException(
                        "You can only view your own appointments"
                );
            }
        }

        return appointments.findByPatientIdOrderByAppointmentTimeDesc(
                patientId
        );
    }

    // Doctor views all appointments assigned to their account
    @Transactional(readOnly = true)
    public List<Appointment> forLoggedInDoctor() {

        requireRole("DOCTOR");

        Doctor doctor = doctors.findByEmail(getAuthenticatedEmail())
                .orElseThrow(() ->
                        new NoSuchElementException("Doctor account not found"));

        return appointments.findByDoctorIdOrderByAppointmentTimeAsc(
                doctor.getId()
        );
    }

    // Doctor updates appointment status
    @Transactional
    public Appointment updateAppointmentStatus(
            Long appointmentId,
            String newStatus) {

        if (!hasRole("DOCTOR")) {
            throw new AccessDeniedException(
                    "Only doctors can update appointment status"
            );
        }

        Doctor doctor = doctors.findByEmail(getAuthenticatedEmail())
                .orElseThrow(() ->
                        new NoSuchElementException("Doctor not found"));

        Appointment appointment = appointments.findById(appointmentId)
                .orElseThrow(() ->
                        new NoSuchElementException("Appointment not found"));

        if (!appointment.getDoctor().getId().equals(doctor.getId())) {
            throw new AccessDeniedException(
                    "You can only manage your own appointments"
            );
        }

        if (newStatus == null) {
            throw new IllegalArgumentException("Status is required");
        }

        String status = newStatus.trim().toUpperCase();

        if (!List.of("CONFIRMED", "COMPLETED", "CANCELLED")
                .contains(status)) {

            throw new IllegalArgumentException(
                    "Invalid appointment status"
            );
        }

        if (!ACTIVE_STATUSES.contains(appointment.getStatus())) {
            throw new IllegalStateException(
                    "This appointment can no longer be updated"
            );
        }

        appointment.setStatus(status);

        return appointments.save(appointment);
    }

    // Patient, Doctor or Admin cancels appointment
    @Transactional
    public Appointment cancelAppointment(Long appointmentId) {

        Appointment appointment = appointments.findById(appointmentId)
                .orElseThrow(() ->
                        new NoSuchElementException("Appointment not found"));

        if (!hasRole("ADMIN")) {

            String email = getAuthenticatedEmail();

            if (hasRole("PATIENT")) {

                if (!appointment.getPatient().getEmail()
                        .equalsIgnoreCase(email)) {

                    throw new AccessDeniedException(
                            "You can only cancel your own appointments"
                    );
                }

            } else if (hasRole("DOCTOR")) {

                if (!appointment.getDoctor().getEmail()
                        .equalsIgnoreCase(email)) {

                    throw new AccessDeniedException(
                            "You can only cancel appointments assigned to you"
                    );
                }

            } else {

                throw new AccessDeniedException(
                        "You are not authorized to cancel this appointment"
                );
            }
        }

        if (!ACTIVE_STATUSES.contains(appointment.getStatus())) {
            throw new IllegalStateException(
                    "Only booked or confirmed appointments can be cancelled"
            );
        }

        appointment.setStatus("CANCELLED");

        return appointments.save(appointment);
    }
}
