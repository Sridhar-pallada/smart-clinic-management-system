package com.smartclinic.service;

import com.smartclinic.entity.*;
import com.smartclinic.repository.*;

import org.springframework.stereotype.Service;

import java.time.*;
import java.util.*;

@Service
public class DoctorService {

    private final DoctorRepository doctors;
    private final AppointmentRepository appointments;

    private static final List<String> ACTIVE_STATUSES =
            List.of("BOOKED", "CONFIRMED");

    public DoctorService(
            DoctorRepository doctors,
            AppointmentRepository appointments) {
        this.doctors = doctors;
        this.appointments = appointments;
    }

    // Public doctor search
    public List<Doctor> search(String specialty, String name) {

        if (name != null && !name.isBlank()) {
            return doctors
                    .findByFullNameContainingIgnoreCaseAndApprovedTrueAndActiveTrue(name);
        }

        if (specialty != null && !specialty.isBlank()) {
            return doctors
                    .findBySpecialtyIgnoreCaseAndApprovedTrueAndActiveTrue(specialty);
        }

        return doctors.findByApprovedTrueAndActiveTrue();
    }

    // Get available appointment slots
    public List<String> availableSlots(Long doctorId, LocalDate date) {

        Doctor doctor = doctors.findById(doctorId)
                .orElseThrow(() ->
                        new NoSuchElementException("Doctor not found"));

        if (!doctor.isApproved() || !doctor.isActive()) {
            throw new IllegalStateException("Doctor is not available");
        }

        List<String> configured = doctor.getAvailableTimes() == null
                ? List.of()
                : Arrays.stream(doctor.getAvailableTimes().split(","))
                        .map(String::trim)
                        .filter(s -> !s.isBlank())
                        .toList();

        Set<LocalDateTime> booked = new HashSet<>();

        appointments
                .findByDoctorIdAndAppointmentTimeBetweenAndStatusIn(
                        doctorId,
                        date.atStartOfDay(),
                        date.plusDays(1).atStartOfDay(),
                        ACTIVE_STATUSES
                )
                .forEach(a -> booked.add(a.getAppointmentTime()));

        return configured.stream()
                .filter(s -> {
                    try {
                        LocalDateTime slot =
                                LocalDateTime.of(date, LocalTime.parse(s));

                        return !booked.contains(slot)
                                && slot.isAfter(LocalDateTime.now());

                    } catch (Exception e) {
                        return false;
                    }
                })
                .toList();
    }

    // Admin: view all doctors
    public List<Doctor> getAllDoctors() {
        return doctors.findAll();
    }

    // Admin: view pending doctors
    public List<Doctor> getPendingDoctors() {
        return doctors.findByApprovedFalseAndRejectedFalse();
    }

    // Admin: approve doctor
    public Doctor approveDoctor(Long doctorId) {

        Doctor doctor = doctors.findById(doctorId)
                .orElseThrow(() ->
                        new NoSuchElementException("Doctor not found"));

        if (doctor.isRejected()) {
            throw new IllegalStateException(
                    "This application has already been rejected");
        }

        doctor.setApproved(true);
        doctor.setRejected(false);
        doctor.setActive(true);

        return doctors.save(doctor);
    }

    // Admin: reject doctor
    public Doctor rejectDoctor(Long doctorId) {

        Doctor doctor = doctors.findById(doctorId)
                .orElseThrow(() ->
                        new NoSuchElementException("Doctor not found"));

        if (doctor.isApproved()) {
            throw new IllegalStateException(
                    "An approved doctor cannot be rejected");
        }

        doctor.setApproved(false);
        doctor.setRejected(true);
        doctor.setActive(false);

        return doctors.save(doctor);
    }

    // Admin: activate/deactivate doctor
    public Doctor updateDoctorStatus(Long doctorId, boolean active) {

        Doctor doctor = doctors.findById(doctorId)
                .orElseThrow(() ->
                        new NoSuchElementException("Doctor not found"));

        if (!doctor.isApproved() || doctor.isRejected()) {
            throw new IllegalStateException(
                    "Only approved doctors can be activated");
        }

        doctor.setActive(active);

        return doctors.save(doctor);
    }

    public Doctor addDoctor(Doctor doctor) {
        return doctors.save(doctor);
    }

    public boolean validateDoctorLogin(String email, String phone) {
        return doctors.findByEmail(email)
                .map(d -> d.getPhone().equals(phone))
                .orElse(false);
    }
}
