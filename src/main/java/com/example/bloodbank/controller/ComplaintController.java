package com.example.bloodbank.controller;

import com.example.bloodbank.model.Complaint;
import com.example.bloodbank.repository.ComplaintRepository;
import com.example.bloodbank.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    @Autowired
    private ComplaintRepository complaintRepo;

    @GetMapping
    public ResponseEntity<List<Complaint>> getAll() {
        return ResponseEntity.ok(complaintRepo.findAll());
    }

    @PostMapping
    public ResponseEntity<Complaint> create(@RequestBody Complaint complaint) {
        complaint.setStatus("Pending");
        return ResponseEntity.ok(complaintRepo.save(complaint));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Complaint> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Complaint complaint = complaintRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Komplain tidak ditemukan"));
        complaint.setStatus(body.get("status"));
        return ResponseEntity.ok(complaintRepo.save(complaint));
    }
}
