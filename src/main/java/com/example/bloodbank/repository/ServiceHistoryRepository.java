package com.example.bloodbank.repository;

import com.example.bloodbank.model.ServiceHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ServiceHistoryRepository extends JpaRepository<ServiceHistory, Long> {
    // Melihat history untuk satu request tertentu
    @Query("SELECT sh FROM ServiceHistory sh WHERE sh.bloodRequest.id_request = :requestId")
    List<ServiceHistory> findByRequestId(@Param("requestId") Long requestId);
}