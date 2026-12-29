package com.smartclinic.controller;

import com.smartclinic.entity.Doctor;
import com.smartclinic.service.DoctorService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/admin/doctors")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminDoctorController {

    private final DoctorService doctorService;

    public AdminDoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    // View all doctors
    @GetMapping
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        return ResponseEntity.ok(doctorService.getAllDoctors());
    }

    // View pending doctors
    @GetMapping("/pending")
    public ResponseEntity<List<Doctor>> getPendingDoctors() {
        return ResponseEntity.ok(doctorService.getPendingDoctors());
    }

    // Approve doctor
    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approveDoctor(@PathVariable Long id) {
        try {
            Doctor doctor = doctorService.approveDoctor(id);

            return ResponseEntity.ok(Map.of(
                    "message", "Doctor approved successfully",
                    "doctorId", doctor.getId(),
                    "approved", doctor.isApproved()
            ));

        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", e.getMessage()));
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // Reject doctor
    @PutMapping("/{id}/reject")
    public ResponseEntity<?> rejectDoctor(@PathVariable Long id) {
        try {
            Doctor doctor = doctorService.rejectDoctor(id);

            return ResponseEntity.ok(Map.of(
                    "message", "Doctor application rejected",
                    "doctorId", doctor.getId(),
                    "rejected", doctor.isRejected()
            ));

        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404)
                    .body(Map.of("message", e.getMessage()));
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // Activate or deactivate doctor
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestParam boolean active) {

        try {
            Doctor doctor = doctorService.updateDoctorStatus(id, active);

            return ResponseEntity.ok(Map.of(
                    "message", "Doctor status updated successfully",
                    "doctorId", doctor.getId(),
                    "active", doctor.isActive()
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
