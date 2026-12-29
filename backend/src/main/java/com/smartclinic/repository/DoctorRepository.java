package com.smartclinic.repository;

import com.smartclinic.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

    Optional<Doctor> findByEmail(String email);

    boolean existsByEmail(String email);

    List<Doctor> findBySpecialtyIgnoreCaseAndApprovedTrueAndActiveTrue(
            String specialty);

    List<Doctor> findByFullNameContainingIgnoreCaseAndApprovedTrueAndActiveTrue(
            String name);

    List<Doctor> findByApprovedTrueAndActiveTrue();

    List<Doctor> findByApprovedFalseAndRejectedFalse();

    List<Doctor> findByApprovedTrue();
}
