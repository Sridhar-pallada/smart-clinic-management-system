package com.smartclinic.config;

import com.smartclinic.entity.Admin;
import com.smartclinic.repository.AdminRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminBootstrap implements CommandLineRunner {

    private final AdminRepository admins;
    private final PasswordEncoder passwordEncoder;

    @Value("${ADMIN_NAME:}")
    private String adminName;

    @Value("${ADMIN_EMAIL:}")
    private String adminEmail;

    @Value("${ADMIN_PASSWORD:}")
    private String adminPassword;

    public AdminBootstrap(
            AdminRepository admins,
            PasswordEncoder passwordEncoder) {
        this.admins = admins;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        if (adminName.isBlank()
                || adminEmail.isBlank()
                || adminPassword.isBlank()) {
            System.out.println("Admin bootstrap skipped: credentials not configured.");
            return;
        }

        String email = adminEmail.trim().toLowerCase();

        if (admins.existsByEmail(email)) {
            System.out.println("Bootstrap admin already exists.");
            return;
        }

        if (adminPassword.length() < 12
                || adminPassword.getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72) {
            throw new IllegalStateException(
                    "Bootstrap admin password must be at least 12 characters and at most 72 bytes."
            );
        }

        Admin admin = new Admin();
        admin.setFullName(adminName.trim());
        admin.setEmail(email);
        admin.setPasswordHash(passwordEncoder.encode(adminPassword));

        admins.save(admin);

        System.out.println("Initial admin account created successfully.");
    }
}
