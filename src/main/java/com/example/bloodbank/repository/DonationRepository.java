package com.example.bloodbank.repository;

import com.example.bloodbank.model.Donation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DonationRepository extends JpaRepository<Donation, Long> {
    // Melihat riwayat donor berdasarkan ID Donor
    List<Donation> findByDonorIdDonor(Long donorId);
}