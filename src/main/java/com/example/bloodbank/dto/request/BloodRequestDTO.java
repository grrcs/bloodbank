package com.example.bloodbank.dto.request;
import lombok.Data;

@Data
public class BloodRequestDTO {
    private Long userId;
    private Long locationId;
    private String bloodType;
    private Integer quantity;
}