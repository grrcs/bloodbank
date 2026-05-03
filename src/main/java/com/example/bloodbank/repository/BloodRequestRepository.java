package com.example.bloodbank.repository;

import com.example.bloodbank.model.BloodRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BloodRequestRepository extends JpaRepository<BloodRequest, Long> {
    // Melihat semua request berdasarkan status (misal: "Pending")
    List<BloodRequest> findByStatus(String status);

    // Melihat riwayat request milik user tertentu
    @Query("SELECT br FROM BloodRequest br WHERE br.user.id_user = :userId")
    List<BloodRequest> findByUserId(@Param("userId") Long userId);
}