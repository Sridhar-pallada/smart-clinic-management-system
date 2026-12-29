package com.smartclinic.service;

import com.smartclinic.dto.*;
import com.smartclinic.entity.*;
import com.smartclinic.repository.*;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class AuthService {

    private final PatientRepository patients;
    private final DoctorRepository doctors;
    private final AdminRepository admins;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokens;

    public AuthService(
            PatientRepository patients,
            DoctorRepository doctors,
            AdminRepository admins,
            PasswordEncoder passwordEncoder,
            TokenService tokens) {

        this.patients = patients;
        this.doctors = doctors;
        this.admins = admins;
        this.passwordEncoder = passwordEncoder;
        this.tokens = tokens;
    }

    public Map<String, Object> registerPatient(PatientRegisterRequest request) {

        if (patients.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Email already registered");
        }

        if (patients.existsByPhone(request.phone())) {
            throw new IllegalArgumentException("Phone already registered");
        }

        Patient patient = new Patient();
        patient.setFullName(request.fullName());
        patient.setEmail(request.email());
        patient.setPhone(request.phone());
        patient.setAge(request.age());
        patient.setGender(request.gender());
        patient.setPasswordHash(passwordEncoder.encode(request.password()));

        patients.save(patient);

        return Map.of(
                "message", "Patient registered successfully",
                "email", patient.getEmail(),
                "userId", patient.getId()
        );
    }

    public Map<String, Object> registerDoctor(DoctorRegisterRequest request) {

        if (doctors.existsByEmail(request.email())) {
            throw new IllegalArgumentException("Doctor email already registered");
        }

        Doctor doctor = new Doctor();
        doctor.setFullName(request.fullName());
        doctor.setEmail(request.email());
        doctor.setPhone(request.phone());
        doctor.setSpecialty(request.specialty());
        doctor.setQualification(request.qualification());
        doctor.setPasswordHash(passwordEncoder.encode(request.password()));
        doctor.setApproved(false);
        doctor.setActive(true);

        doctors.save(doctor);

        return Map.of(
                "message", "Doctor registration submitted. Awaiting admin approval.",
                "email", doctor.getEmail(),
                "userId", doctor.getId(),
                "approved", false
        );
    }

    public Map<String, Object> login(LoginRequest request) {

        String email = request.email().trim().toLowerCase();
        String role = request.role().trim().toUpperCase();

        String passwordHash;
        Long userId;

        switch (role) {

            case "PATIENT" -> {
                Patient patient = patients.findByEmail(email)
                        .orElseThrow(() ->
                                new IllegalArgumentException("Invalid credentials"));

                passwordHash = patient.getPasswordHash();

                if (passwordHash == null ||
                        !passwordEncoder.matches(request.password(), passwordHash)) {
                    throw new IllegalArgumentException("Invalid credentials");
                }

                userId = patient.getId();
            }

            case "DOCTOR" -> {
                Doctor doctor = doctors.findByEmail(email)
                        .orElseThrow(() ->
                                new IllegalArgumentException("Invalid credentials"));

                if (!doctor.isApproved() || !doctor.isActive()) {
                    throw new IllegalArgumentException(
                            "Doctor account is awaiting approval or inactive"
                    );
                }

                passwordHash = doctor.getPasswordHash();

                if (passwordHash == null ||
                        !passwordEncoder.matches(request.password(), passwordHash)) {
                    throw new IllegalArgumentException("Invalid credentials");
                }

                userId = doctor.getId();
            }

            case "ADMIN" -> {
                Admin admin = admins.findByEmail(email)
                        .orElseThrow(() ->
                                new IllegalArgumentException("Invalid credentials"));

                passwordHash = admin.getPasswordHash();

                if (!passwordEncoder.matches(request.password(), passwordHash)) {
                    throw new IllegalArgumentException("Invalid credentials");
                }

                userId = admin.getId();
            }

            default -> throw new IllegalArgumentException("Invalid role");
        }

        String token = tokens.generateToken(email, role);

        return Map.of(
                "message", "Login successful",
                "token", token,
                "email", email,
                "role", role,
                "userId", userId
        );
    }
}
