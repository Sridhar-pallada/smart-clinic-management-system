package com.smartclinic.controller;
import com.smartclinic.entity.Doctor; import com.smartclinic.service.*; import org.springframework.http.*; import org.springframework.web.bind.annotation.*; import java.time.LocalDate; import java.util.*;
@RestController @RequestMapping("/api/doctors") @CrossOrigin(origins="*")
public class DoctorController {
 private final DoctorService service; private final TokenService tokens;
 public DoctorController(DoctorService s,TokenService t){service=s;tokens=t;}
 @GetMapping public ResponseEntity<List<Doctor>> all(@RequestParam(required=false) String specialty,@RequestParam(required=false) String name,@RequestParam(required=false) String date,@RequestParam(required=false) String time){List<Doctor> result=service.search(specialty,name);if(date!=null&&!date.isBlank()&&time!=null&&!time.isBlank()){LocalDate requestedDate=LocalDate.parse(date);result=result.stream().filter(d->service.availableSlots(d.getId(),requestedDate).contains(time)).toList();}return ResponseEntity.ok(result);}
 @PostMapping public ResponseEntity<Doctor> add(@RequestBody @jakarta.validation.Valid Doctor doctor){return ResponseEntity.status(HttpStatus.CREATED).body(service.addDoctor(doctor));}
 @GetMapping("/{id}/availability") public ResponseEntity<?> availability(@PathVariable Long id,@RequestParam String date,@RequestHeader(value="Authorization",required=false) String authorization){if(authorization==null||!authorization.startsWith("Bearer ")||!tokens.isValid(authorization.substring(7)))return ResponseEntity.status(401).body(Map.of("message","Valid bearer token required"));try{return ResponseEntity.ok(Map.of("doctorId",id,"date",date,"availableTimes",service.availableSlots(id,LocalDate.parse(date))));}catch(Exception e){return ResponseEntity.badRequest().body(Map.of("message",e.getMessage()));}}
@PostMapping("/login")
public ResponseEntity<?> login(
        @RequestParam String email,
        @RequestParam String phone) {

    if (!service.validateDoctorLogin(email, phone)) {
        return ResponseEntity.status(401)
                .body(Map.of("message", "Invalid credentials"));
    }

    String token = tokens.generateToken(email, "DOCTOR");

    return ResponseEntity.ok(Map.of(
            "token", token,
            "email", email,
            "role", "DOCTOR"
    ));
}}
