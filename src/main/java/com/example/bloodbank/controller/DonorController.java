package com.example.bloodbank.controller;

import com.example.bloodbank.model.Donor;
import com.example.bloodbank.repository.DonorRepository;
import com.example.bloodbank.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donors")
public class DonorController {

    @Autowired
    private DonorRepository donorRepo;

    @GetMapping
    public ResponseEntity<List<Donor>> getAll() {
        return ResponseEntity.ok(donorRepo.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Donor> getById(@PathVariable Long id) {
        Donor donor = donorRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donor tidak ditemukan"));
        return ResponseEntity.ok(donor);
    }

    @PostMapping
    public ResponseEntity<Donor> create(@RequestBody Donor donor) {
        return ResponseEntity.ok(donorRepo.save(donor));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Donor> update(@PathVariable Long id, @RequestBody Donor donorUpdate) {
        Donor donor = donorRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donor tidak ditemukan"));
        donor.setNama_ayah(donorUpdate.getNama_ayah());
        donor.setNama_ibu(donorUpdate.getNama_ibu());
        donor.setGender(donorUpdate.getGender());
        donor.setGolongan_darah(donorUpdate.getGolongan_darah());
        donor.setAlamat(donorUpdate.getAlamat());
        return ResponseEntity.ok(donorRepo.save(donor));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        donorRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donor tidak ditemukan"));
        donorRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
