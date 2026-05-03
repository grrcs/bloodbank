package com.example.bloodbank.repository;

import com.example.bloodbank.model.BloodRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BloodRequestRepository extends JpaRepository<BloodRequest, Long> {
    // Melihat semua request berdasarkan status (misal: "Pending")
    List<BloodRequest> findByStatus(String status);
    
    // Melihat riwayat request milik user tertentu
    List<BloodRequest> findByUserIdUser(Long userId);
}