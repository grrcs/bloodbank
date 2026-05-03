package com.example.bloodbank.controller;

import com.example.bloodbank.model.Location;
import com.example.bloodbank.repository.LocationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lokasi")
public class LocationController {

    @Autowired private LocationRepository locationRepo;

    @GetMapping
    public List<Location> getAll() {
        return locationRepo.findAll();
    }

    @PostMapping
    public Location create(@RequestBody Location location) {
        return locationRepo.save(location);
    }
}