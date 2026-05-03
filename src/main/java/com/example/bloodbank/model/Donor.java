package com.example.bloodbank.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "donor")
@Data
public class Donor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_donor;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String nama_ayah;
    private String nama_ibu;
    
    @Column(length = 10, nullable = false)
    private String gender;

    @Column(length = 5, nullable = false)
    private String golongan_darah;

    @Column(columnDefinition = "TEXT")
    private String alamat;
}