package com.example.bloodbank.repository;

import com.example.bloodbank.model.BloodStock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface BloodStockRepository extends JpaRepository<BloodStock, Long> {
    // Mencari stok spesifik di satu lokasi untuk golongan darah tertentu
    Optional<BloodStock> findByLocationIdLocationAndBloodType(Long locationId, String bloodType);
    
    // Melihat semua stok di lokasi tertentu
    List<BloodStock> findByLocationIdLocation(Long locationId);
}