package com.hms.backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "bills")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Bill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    private LocalDateTime billDate;
    
    // Services like Room Charges, Doctor Consultation, Medicines, etc.
    @Column(columnDefinition = "TEXT")
    private String services;

    private Double totalAmount;
    
    private Double discount;
    
    private Double amountPaid;

    @Enumerated(EnumType.STRING)
    private PaymentStatus status;

}
