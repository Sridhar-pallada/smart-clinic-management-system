package com.smartclinic.controller;

import com.smartclinic.dto.AppointmentRequest;
import com.smartclinic.entity.Appointment;
import com.smartclinic.service.AppointmentService;

import jakarta.validation.Valid;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    private final AppointmentService service;

    public AppointmentController(AppointmentService service) {
        this.service = service;
    }

    // Patient books appointment
    @PostMapping
    public ResponseEntity<?> book(
            @Valid @RequestBody AppointmentRequest request) {

        try {

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(service.book(request));

        } catch (NoSuchElementException e) {

            return ResponseEntity.status(404)
                    .body(Map.of("message", e.getMessage()));

        } catch (IllegalStateException e) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));

        } catch (DataIntegrityViolationException e) {

            return ResponseEntity.status(409)
                    .body(Map.of(
                            "message",
                            "This appointment slot is already booked. Please choose another time."
                    ));
        }
    }

    // Doctor views appointments for selected date
    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Appointment>> doctorAppointments(
            @PathVariable Long doctorId,
            @RequestParam String date) {

        return ResponseEntity.ok(
                service.forDoctorOnDate(
                        doctorId,
                        LocalDate.parse(date)
                )
        );
    }

    // Doctor views all their appointments
    @GetMapping("/doctor/my")
    public ResponseEntity<?> myDoctorAppointments() {

        return ResponseEntity.ok(
                service.forLoggedInDoctor()
        );
    }

    // Patient views appointment history
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Appointment>> patientAppointments(
            @PathVariable Long patientId) {

        return ResponseEntity.ok(
                service.forPatient(patientId)
        );
    }

    // Doctor updates appointment status
    @PutMapping("/{appointmentId}/status")
    public ResponseEntity<?> updateAppointmentStatus(
            @PathVariable Long appointmentId,
            @RequestBody Map<String, String> request) {

        try {

            String status = request.get("status");

            if (status == null || status.isBlank()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("message", "Status is required"));
            }

            return ResponseEntity.ok(
                    service.updateAppointmentStatus(
                            appointmentId,
                            status
                    )
            );

        } catch (NoSuchElementException e) {

            return ResponseEntity.status(404)
                    .body(Map.of("message", e.getMessage()));

        } catch (IllegalArgumentException | IllegalStateException e) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // Cancel appointment
    @DeleteMapping("/{appointmentId}")
    public ResponseEntity<?> cancelAppointment(
            @PathVariable Long appointmentId) {

        try {

            return ResponseEntity.ok(
                    service.cancelAppointment(appointmentId)
            );

        } catch (NoSuchElementException e) {

            return ResponseEntity.status(404)
                    .body(Map.of("message", e.getMessage()));

        } catch (IllegalStateException e) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
}
