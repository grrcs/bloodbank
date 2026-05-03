package com.example.bloodbank.controller;

import com.example.bloodbank.model.Donation;
import com.example.bloodbank.repository.DonationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donations")
public class DonationController {

    @Autowired
    private DonationRepository donationRepo;

    @GetMapping
    public ResponseEntity<List<Donation>> getAll() {
        return ResponseEntity.ok(donationRepo.findAll());
    }

    @PostMapping
    public ResponseEntity<Donation> create(@RequestBody Donation donation) {
        return ResponseEntity.ok(donationRepo.save(donation));
    }

    @GetMapping("/donor/{donorId}")
    public ResponseEntity<List<Donation>> getByDonor(@PathVariable Long donorId) {
        return ResponseEntity.ok(donationRepo.findByDonorId(donorId));
    }
}
