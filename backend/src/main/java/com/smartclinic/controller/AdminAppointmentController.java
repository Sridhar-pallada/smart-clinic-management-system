package com.smartclinic.controller;

import com.smartclinic.entity.Appointment;
import com.smartclinic.repository.AppointmentRepository;
import com.smartclinic.service.AppointmentService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/admin/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminAppointmentController {

    private final AppointmentRepository appointmentRepository;
    private final AppointmentService appointmentService;

    public AdminAppointmentController(
            AppointmentRepository appointmentRepository,
            AppointmentService appointmentService) {

        this.appointmentRepository = appointmentRepository;
        this.appointmentService = appointmentService;
    }

    // View all appointments
    @GetMapping
    public ResponseEntity<List<Appointment>> getAllAppointments() {

        return ResponseEntity.ok(
                appointmentRepository.findAll()
        );
    }

    // View appointments by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Appointment>> getAppointmentsByStatus(
            @PathVariable String status) {

        List<Appointment> appointments =
                appointmentRepository.findAll()
                        .stream()
                        .filter(a -> a.getStatus() != null
                                && a.getStatus().equalsIgnoreCase(status))
                        .toList();

        return ResponseEntity.ok(appointments);
    }

    // View individual appointment
    @GetMapping("/{id}")
    public ResponseEntity<?> getAppointmentById(
            @PathVariable Long id) {

        return appointmentRepository.findById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(404)
                        .body(Map.of(
                                "message",
                                "Appointment not found"
                        )));
    }

    // Cancel any appointment as Admin
    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelAppointment(
            @PathVariable Long id) {

        try {

            Appointment appointment =
                    appointmentService.cancelAppointment(id);

            return ResponseEntity.ok(Map.of(
                    "message", "Appointment cancelled successfully",
                    "appointmentId", appointment.getId(),
                    "status", appointment.getStatus()
            ));

        } catch (NoSuchElementException e) {

            return ResponseEntity.status(404)
                    .body(Map.of("message", e.getMessage()));

        } catch (IllegalStateException e) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
}
