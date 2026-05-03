package com.example.bloodbank.repository;

import com.example.bloodbank.model.ServiceHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ServiceHistoryRepository extends JpaRepository<ServiceHistory, Long> {
    // Melihat history untuk satu request tertentu
    List<ServiceHistory> findByBloodRequestIdRequest(Long requestId);
}