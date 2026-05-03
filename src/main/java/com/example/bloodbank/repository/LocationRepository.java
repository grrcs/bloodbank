package com.example.bloodbank.repository;

import com.example.bloodbank.model.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LocationRepository extends JpaRepository<Location, Long> {
    // Memungkinkan pencarian lokasi berdasarkan kota
    List<Location> findByCity(String city);
}