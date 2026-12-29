package com.smartclinic.dto;

import jakarta.validation.constraints.*;

public record DoctorRegisterRequest(

    @NotBlank
    String fullName,

    @Email
    @NotBlank
    String email,

    @NotBlank
    String phone,

    @NotBlank
    String specialty,

    @NotBlank
    String qualification,

    @NotBlank
    @Size(min = 8, max = 72)
    String password

) {}
