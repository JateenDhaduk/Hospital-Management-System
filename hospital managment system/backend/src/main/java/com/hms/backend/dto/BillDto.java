package com.hms.backend.dto;

import com.hms.backend.entity.PaymentStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class BillDto {
    private Long id;
    private Long patientId;
    private String patientName;
    private LocalDateTime billDate;
    private String services;
    private Double totalAmount;
    private Double discount;
    private Double amountPaid;
    private PaymentStatus status;
}
