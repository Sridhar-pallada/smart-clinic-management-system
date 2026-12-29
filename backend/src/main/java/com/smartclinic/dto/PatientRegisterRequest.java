package com.smartclinic.dto;

import jakarta.validation.constraints.*;

public record PatientRegisterRequest(

    @NotBlank
    String fullName,

    @Email
    @NotBlank
    String email,

    @NotBlank
    String phone,

    @Min(1)
    @Max(120)
    Integer age,

    String gender,

    @NotBlank
    @Size(min = 8, max = 72)
    String password

) {}
