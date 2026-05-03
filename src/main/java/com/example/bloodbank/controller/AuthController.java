package com.example.bloodbank.controller;

import com.example.bloodbank.model.User;
import com.example.bloodbank.repository.UserRepository;
import com.example.bloodbank.dto.response.MessageResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private UserRepository userRepo;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if(userRepo.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Email sudah terdaftar!"));
        }
        userRepo.save(user);
        return ResponseEntity.ok(new MessageResponse("User berhasil didaftarkan"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginReq) {
        return userRepo.findByEmail(loginReq.getEmail())
            .filter(user -> user.getPassword().equals(loginReq.getPassword()))
            .map(user -> ResponseEntity.ok(user))
            .orElse(ResponseEntity.status(401).build());
    }
}