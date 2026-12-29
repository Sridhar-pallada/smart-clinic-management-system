package com.smartclinic.entity;
import jakarta.persistence.*; import jakarta.validation.constraints.*; import java.time.LocalDateTime;
@Entity @Table(name="prescriptions")
public class Prescription {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @ManyToOne(optional=false) @JoinColumn(name="appointment_id",nullable=false) private Appointment appointment;
 @NotBlank @Column(length=4000) private String medicines;
 @Column(length=2000) private String instructions;
 private LocalDateTime createdAt=LocalDateTime.now();
 public Prescription() {}
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public Appointment getAppointment(){return appointment;} public void setAppointment(Appointment v){appointment=v;}
 public String getMedicines(){return medicines;} public void setMedicines(String v){medicines=v;}
 public String getInstructions(){return instructions;} public void setInstructions(String v){instructions=v;}
 public LocalDateTime getCreatedAt(){return createdAt;} public void setCreatedAt(LocalDateTime v){createdAt=v;}
}
