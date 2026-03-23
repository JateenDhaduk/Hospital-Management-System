package com.hms.backend.dto;

import lombok.Data;

@Data
public class StaffDto {
    
    private Long id;
    private Long userId;
    private String firstName;
    private String lastName;
    private String phone;
    private String department;
    private String specialization;
}
