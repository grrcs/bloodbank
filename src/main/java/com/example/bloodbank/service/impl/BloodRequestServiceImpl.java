package com.example.bloodbank.service.impl;

import com.example.bloodbank.dto.request.BloodRequestDTO;
import com.example.bloodbank.model.*;
import com.example.bloodbank.repository.*;
import com.example.bloodbank.service.BloodRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BloodRequestServiceImpl implements BloodRequestService {

    @Autowired private BloodRequestRepository requestRepo;
    @Autowired private UserRepository userRepo;
    @Autowired private LocationRepository locationRepo;
    @Autowired private BloodStockRepository stockRepo;

    @Override
    @Transactional
    public BloodRequest submitRequest(BloodRequestDTO dto) {
        User user = userRepo.findById(dto.getUserId())
            .orElseThrow(() -> new RuntimeException("User tidak ditemukan"));
        Location location = locationRepo.findById(dto.getLocationId())
            .orElseThrow(() -> new RuntimeException("Lokasi tidak ditemukan"));

        BloodRequest request = new BloodRequest();
        request.setUser(user);
        request.setLocation(location);
        request.setBlood_type(dto.getBloodType());
        request.setQuantity(dto.getQuantity());
        request.setStatus("Pending");
        
        return requestRepo.save(request);
    }

    @Override
    public List<BloodRequest> getAllRequests() {
        return requestRepo.findAll();
    }

    @Override
    @Transactional
    public BloodRequest approveRequest(Long requestId) {
        BloodRequest request = requestRepo.findById(requestId).orElseThrow();
        
        // Logika OOP: Cek Stok sebelum approve
        BloodStock stock = stockRepo.findByLocationAndBloodType(
            request.getLocation().getId_location(), request.getBlood_type()
        ).orElseThrow(() -> new RuntimeException("Stok tidak tersedia di lokasi ini"));

        if (stock.getQuantity() < request.getQuantity()) {
            throw new RuntimeException("Stok darah tidak mencukupi!");
        }

        // Kurangi stok dan update status
        stock.setQuantity(stock.getQuantity() - request.getQuantity());
        stockRepo.save(stock);
        
        request.setStatus("Selesai");
        return requestRepo.save(request);
    }

    @Override
    public List<BloodRequest> getRequestsByUser(Long userId) {
        return requestRepo.findByUserId(userId);
    }
}