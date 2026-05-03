package com.example.bloodbank.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "lokasi")
@Data
public class Location {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_location;

    @Column(length = 100, nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String address;

    @Column(length = 50, nullable = false)
    private String city;

    private Double latitude;
    private Double longitude;
}