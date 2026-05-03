package com.example.bloodbank.repository;

import com.example.bloodbank.model.Donor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface DonorRepository extends JpaRepository<Donor, Long> {
    // Mencari data donor berdasarkan ID User (karena relasi OneToOne)
    @Query("SELECT d FROM Donor d WHERE d.user.id_user = :userId")
    Optional<Donor> findByUserId(@Param("userId") Long userId);
}