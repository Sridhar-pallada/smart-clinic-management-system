package com.smartclinic.controller;
import com.smartclinic.dto.PrescriptionRequest; import com.smartclinic.entity.*; import com.smartclinic.repository.*; import com.smartclinic.service.TokenService; import jakarta.validation.Valid; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/prescriptions") @CrossOrigin(origins="*")
public class PrescriptionController {
 private final PrescriptionRepository prescriptions; private final AppointmentRepository appointments; private final TokenService tokens;
 public PrescriptionController(PrescriptionRepository p,AppointmentRepository a,TokenService t){prescriptions=p;appointments=a;tokens=t;}
 @PostMapping public ResponseEntity<?> create(@Valid @RequestBody PrescriptionRequest r,@RequestHeader(value="Authorization",required=false) String auth){if(auth==null||!auth.startsWith("Bearer ")||!tokens.isValid(auth.substring(7)))return ResponseEntity.status(401).body(Map.of("message","Valid bearer token required"));try{Appointment a=appointments.findById(r.appointmentId()).orElseThrow();Prescription p=new Prescription();p.setAppointment(a);p.setMedicines(r.medicines());p.setInstructions(r.instructions());return ResponseEntity.status(201).body(prescriptions.save(p));}catch(NoSuchElementException e){return ResponseEntity.badRequest().body(Map.of("message","Appointment not found"));}}
}
