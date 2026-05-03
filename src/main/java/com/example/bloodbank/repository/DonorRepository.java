package com.example.bloodbank.repository;

import com.example.bloodbank.model.Donor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DonorRepository extends JpaRepository<Donor, Long> {
    // Mencari data donor berdasarkan ID User (karena relasi OneToOne)
    java.util.Optional<Donor> findByUserIdUser(Long userId);
}