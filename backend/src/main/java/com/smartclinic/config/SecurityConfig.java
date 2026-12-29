package com.smartclinic.config;

import com.smartclinic.security.JwtAuthenticationFilter;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.config.Customizer;
import org.springframework.boot.web.servlet.FilterRegistrationBean;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .cors(Customizer.withDefaults())
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .authorizeHttpRequests(auth -> auth

                // Authentication and registration
                .requestMatchers("/api/auth/**").permitAll()

                // Admin APIs
                .requestMatchers("/api/admin/**").hasRole("ADMIN")

                // Public doctor search
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/doctors"
                ).permitAll()

                // Doctor availability
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/doctors/*/availability"
                ).authenticated()

                // Only Admin can add doctors
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/doctors"
                ).hasRole("ADMIN")

                // Only Patients can book appointments
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/appointments"
                ).hasRole("PATIENT")

                // Doctor appointment access
                .requestMatchers(
                    "/api/appointments/doctor/**"
                ).hasAnyRole("DOCTOR", "ADMIN")

                // Patient appointment access
                .requestMatchers(
                    "/api/appointments/patient/**"
                ).hasAnyRole("PATIENT", "ADMIN")

                // Only Doctors can update appointment status
                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/appointments/*/status"
                ).hasRole("DOCTOR")

                // Patient, Doctor and Admin can cancel
                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/appointments/*"
                ).hasAnyRole("PATIENT", "DOCTOR", "ADMIN")

                // Only Doctors can manage prescriptions
                .requestMatchers(
                    "/api/prescriptions/**"
                ).hasRole("DOCTOR")

                // Patient APIs
                .requestMatchers(
                    "/api/patients/**"
                ).authenticated()

                // Remaining endpoints require authentication
                .anyRequest().authenticated()
            )

            .addFilterBefore(
                jwtFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    // CORS configuration
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of("http://localhost:5173")
        );

        configuration.setAllowedMethods(
            List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
        );

        configuration.setAllowedHeaders(
            List.of("Authorization", "Content-Type")
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    // Prevent duplicate JWT filter registration
    @Bean
    public FilterRegistrationBean<JwtAuthenticationFilter>
            jwtFilterRegistration(JwtAuthenticationFilter filter) {

        FilterRegistrationBean<JwtAuthenticationFilter> registration =
            new FilterRegistrationBean<>(filter);

        registration.setEnabled(false);

        return registration;
    }
}
