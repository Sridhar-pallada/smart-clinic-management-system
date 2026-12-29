package com.smartclinic.controller;
import com.smartclinic.entity.Patient; import com.smartclinic.repository.PatientRepository; import jakarta.validation.Valid; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/patients") @CrossOrigin(origins="*")
public class PatientController {
 private final PatientRepository patients; public PatientController(PatientRepository p){patients=p;}
 @PostMapping public ResponseEntity<Patient> create(@Valid @RequestBody Patient p){return ResponseEntity.status(201).body(patients.save(p));}
 @GetMapping("/lookup") public ResponseEntity<?> lookup(@RequestParam String identifier){return patients.findByEmailOrPhone(identifier,identifier).<ResponseEntity<?>>map(ResponseEntity::ok).orElseGet(()->ResponseEntity.notFound().build());}
}
