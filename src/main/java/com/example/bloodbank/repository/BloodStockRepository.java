package com.example.bloodbank.repository;

import com.example.bloodbank.model.BloodStock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface BloodStockRepository extends JpaRepository<BloodStock, Long> {
    // Mencari stok spesifik di satu lokasi untuk golongan darah tertentu
    @Query("SELECT bs FROM BloodStock bs WHERE bs.location.id_location = :locationId AND bs.blood_type = :bloodType")
    Optional<BloodStock> findByLocationAndBloodType(@Param("locationId") Long locationId, @Param("bloodType") String bloodType);

    // Melihat semua stok di lokasi tertentu
    @Query("SELECT bs FROM BloodStock bs WHERE bs.location.id_location = :locationId")
    List<BloodStock> findByLocationId(@Param("locationId") Long locationId);
}