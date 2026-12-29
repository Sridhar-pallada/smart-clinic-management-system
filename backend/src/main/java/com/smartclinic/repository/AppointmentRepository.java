package com.smartclinic.repository;

import com.smartclinic.entity.Appointment;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    @EntityGraph(attributePaths = {"doctor", "patient"})
    @Override
    List<Appointment> findAll();

    @EntityGraph(attributePaths = {"doctor", "patient"})
    @Override
    Optional<Appointment> findById(Long id);

    @EntityGraph(attributePaths = {"doctor", "patient"})
    List<Appointment> findByDoctorIdAndAppointmentTimeBetween(
            Long doctorId,
            LocalDateTime start,
            LocalDateTime end
    );

    @EntityGraph(attributePaths = {"doctor", "patient"})
    List<Appointment> findByDoctorIdAndAppointmentTimeBetweenAndStatusIn(
            Long doctorId,
            LocalDateTime start,
            LocalDateTime end,
            Collection<String> statuses
    );

    @EntityGraph(attributePaths = {"doctor", "patient"})
    List<Appointment> findByPatientIdOrderByAppointmentTimeDesc(Long patientId);

    @EntityGraph(attributePaths = {"doctor", "patient"})
    List<Appointment> findByDoctorIdOrderByAppointmentTimeAsc(Long doctorId);

    boolean existsByDoctorIdAndAppointmentTimeAndStatusIn(
            Long doctorId,
            LocalDateTime appointmentTime,
            Collection<String> statuses
    );

    boolean existsByDoctorIdAndAppointmentTime(
            Long doctorId,
            LocalDateTime appointmentTime
    );
}
