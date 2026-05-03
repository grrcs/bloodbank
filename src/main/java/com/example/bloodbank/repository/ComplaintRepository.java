package com.example.bloodbank.repository;

import com.example.bloodbank.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    // Tambahkan query custom jika diperlukan nanti
}