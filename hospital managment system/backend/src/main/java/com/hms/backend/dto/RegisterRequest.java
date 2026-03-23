package com.hms.backend.dto;

import com.hms.backend.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RegisterRequest {
    @NotBlank
    @Email
    private String username; // used as email
    
    @NotBlank
    private String password;
    
    // Note: In real scenarios, patients register themselves, or admins register staff. 
    // For simplicity, letting registration take a role.
    private Role role; 
}
