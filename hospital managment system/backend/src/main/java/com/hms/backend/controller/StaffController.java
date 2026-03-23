package com.hms.backend.controller;

import com.hms.backend.dto.StaffDto;
import com.hms.backend.service.StaffService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/staff")
@RequiredArgsConstructor
public class StaffController {

    private final StaffService staffService;

    @PostMapping
    public ResponseEntity<StaffDto> createOrUpdateStaff(@RequestBody StaffDto staffDto) {
        return ResponseEntity.ok(staffService.createOrUpdateStaff(staffDto));
    }

    @GetMapping
    public ResponseEntity<List<StaffDto>> getAllStaff() {
        return ResponseEntity.ok(staffService.getAllStaff());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<StaffDto> getStaffByUserId(@PathVariable Long userId) {
        return ResponseEntity.ok(staffService.getStaffByUserId(userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStaff(@PathVariable Long id) {
        staffService.deleteStaff(id);
        return ResponseEntity.ok().build();
    }
}
