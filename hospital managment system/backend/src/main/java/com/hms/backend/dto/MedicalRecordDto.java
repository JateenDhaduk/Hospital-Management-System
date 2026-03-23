package com.hms.backend.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class MedicalRecordDto {
    private Long id;
    private Long patientId;
    private String patientName;
    private Long doctorId;
    private String doctorName;
    private LocalDateTime recordDate;
    private String diagnosis;
    private String treatment;
    private String prescription;
}
