package com.example.bloodbank.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "riwayat_pelayanan")
@Data
public class ServiceHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_riwayat;

    @ManyToOne
    @JoinColumn(name = "request_id", nullable = false)
    private BloodRequest bloodRequest;

    @Column(length = 20)
    private String status;

    private LocalDateTime updated_at;

    @PreUpdate
    @PrePersist
    protected void onUpdate() {
        updated_at = LocalDateTime.now();
    }
}