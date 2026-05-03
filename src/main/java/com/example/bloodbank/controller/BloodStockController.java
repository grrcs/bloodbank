package com.example.bloodbank.controller;

import com.example.bloodbank.model.BloodStock;
import com.example.bloodbank.repository.BloodStockRepository;
import com.example.bloodbank.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/blood-stocks")
public class BloodStockController {

    @Autowired
    private BloodStockRepository stockRepo;

    @GetMapping
    public ResponseEntity<List<BloodStock>> getAll() {
        return ResponseEntity.ok(stockRepo.findAll());
    }

    @GetMapping("/location/{locationId}")
    public ResponseEntity<List<BloodStock>> getByLocation(@PathVariable Long locationId) {
        return ResponseEntity.ok(stockRepo.findByLocationId(locationId));
    }

    @PostMapping
    public ResponseEntity<BloodStock> create(@RequestBody BloodStock stock) {
        return ResponseEntity.ok(stockRepo.save(stock));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BloodStock> update(@PathVariable Long id, @RequestBody BloodStock stockUpdate) {
        BloodStock stock = stockRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stok darah tidak ditemukan"));
        stock.setBlood_type(stockUpdate.getBlood_type());
        stock.setQuantity(stockUpdate.getQuantity());
        return ResponseEntity.ok(stockRepo.save(stock));
    }
}
