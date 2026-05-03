package com.example.bloodbank.service;

import com.example.bloodbank.dto.request.BloodRequestDTO;
import com.example.bloodbank.model.BloodRequest;
import java.util.List;

public interface BloodRequestService {
    BloodRequest submitRequest(BloodRequestDTO dto);
    List<BloodRequest> getAllRequests();
    BloodRequest approveRequest(Long requestId);
    List<BloodRequest> getRequestsByUser(Long userId);
}