package com.example.bloodbank.controller;

import com.example.bloodbank.model.ServiceHistory;
import com.example.bloodbank.repository.ServiceHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/service-history")
public class ServiceHistoryController {

    @Autowired
    private ServiceHistoryRepository historyRepo;

    @GetMapping
    public ResponseEntity<List<ServiceHistory>> getAll() {
        return ResponseEntity.ok(historyRepo.findAll());
    }

    @GetMapping("/request/{requestId}")
    public ResponseEntity<List<ServiceHistory>> getByRequest(@PathVariable Long requestId) {
        return ResponseEntity.ok(historyRepo.findByRequestId(requestId));
    }

    @PostMapping
    public ResponseEntity<ServiceHistory> create(@RequestBody ServiceHistory history) {
        return ResponseEntity.ok(historyRepo.save(history));
    }
}
