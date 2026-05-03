package com.example.bloodbank.controller;

import com.example.bloodbank.dto.request.BloodRequestDTO;
import com.example.bloodbank.model.BloodRequest;
import com.example.bloodbank.service.BloodRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/blood-requests")
public class BloodRequestController {

    @Autowired
    private BloodRequestService bloodRequestService;

    @PostMapping
    public ResponseEntity<BloodRequest> submit(@RequestBody BloodRequestDTO dto) {
        return ResponseEntity.ok(bloodRequestService.submitRequest(dto));
    }

    @GetMapping
    public ResponseEntity<List<BloodRequest>> getAll() {
        return ResponseEntity.ok(bloodRequestService.getAllRequests());
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<BloodRequest> approve(@PathVariable Long id) {
        return ResponseEntity.ok(bloodRequestService.approveRequest(id));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<BloodRequest>> getByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(bloodRequestService.getRequestsByUser(userId));
    }
}
