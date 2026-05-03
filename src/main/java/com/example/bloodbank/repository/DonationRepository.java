package com.example.bloodbank.repository;

import com.example.bloodbank.model.Donation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DonationRepository extends JpaRepository<Donation, Long> {
    // Melihat riwayat donor berdasarkan ID Donor
    @Query("SELECT d FROM Donation d WHERE d.donor.id_donor = :donorId")
    List<Donation> findByDonorId(@Param("donorId") Long donorId);
}