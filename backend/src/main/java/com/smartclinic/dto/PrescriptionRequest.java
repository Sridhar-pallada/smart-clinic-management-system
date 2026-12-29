package com.smartclinic.dto;
import jakarta.validation.constraints.*;
public record PrescriptionRequest(@NotNull Long appointmentId,@NotBlank @Size(max=4000) String medicines,@Size(max=2000) String instructions) {}
