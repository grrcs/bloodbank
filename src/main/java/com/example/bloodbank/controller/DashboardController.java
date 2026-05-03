package com.example.bloodbank.controller;

import com.example.bloodbank.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired private UserRepository userRepo;
    @Autowired private DonorRepository donorRepo;
    @Autowired private BloodStockRepository stockRepo;
    @Autowired private BloodRequestRepository requestRepo;
    @Autowired private DonationRepository donationRepo;
    @Autowired private LocationRepository locationRepo;
    @Autowired private ComplaintRepository complaintRepo;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userRepo.count());
        stats.put("totalDonors", donorRepo.count());
        stats.put("totalBloodStock", stockRepo.count());
        stats.put("totalRequests", requestRepo.count());
        stats.put("totalDonations", donationRepo.count());
        stats.put("totalLocations", locationRepo.count());
        stats.put("totalComplaints", complaintRepo.count());
        stats.put("pendingRequests", requestRepo.findByStatus("Pending").size());
        return ResponseEntity.ok(stats);
    }
}
