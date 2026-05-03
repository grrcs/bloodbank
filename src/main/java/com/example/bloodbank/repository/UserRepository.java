package com.example.bloodbank.repository;

import com.example.bloodbank.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Digunakan untuk mencari user saat login
    Optional<User> findByEmail(String email);
}