package com.example.bloodbank.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "stok_darah")
@Data
public class BloodStock {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_stock;

    @ManyToOne
    @JoinColumn(name = "location_id", nullable = false)
    private Location location;

    @Column(length = 5, nullable = false)
    private String blood_type;

    private Integer quantity;
}