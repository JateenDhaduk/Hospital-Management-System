package com.hms.backend.service;

import com.hms.backend.dto.StaffDto;
import com.hms.backend.entity.Staff;
import com.hms.backend.entity.User;
import com.hms.backend.repository.StaffRepository;
import com.hms.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StaffService {

    private final StaffRepository staffRepository;
    private final UserRepository userRepository;

    public StaffDto createOrUpdateStaff(StaffDto staffDto) {
        Staff staff;

        if (staffDto.getUserId() != null) {
            User user = userRepository.findById(staffDto.getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            staff = staffRepository.findByUserId(user.getId()).orElse(new Staff());
            staff.setUser(user);
        } else if (staffDto.getId() != null) {
            staff = staffRepository.findById(staffDto.getId())
                    .orElse(new Staff());
        } else {
            staff = new Staff();
        }

        staff.setFirstName(staffDto.getFirstName());
        staff.setLastName(staffDto.getLastName());
        staff.setPhone(staffDto.getPhone());
        staff.setDepartment(staffDto.getDepartment());
        staff.setSpecialization(staffDto.getSpecialization());

        Staff saved = staffRepository.save(staff);
        return mapToDto(saved);
    }

    public List<StaffDto> getAllStaff() {
        return staffRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public StaffDto getStaffByUserId(Long userId) {
        return staffRepository.findByUserId(userId).map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("Staff not found for this user"));
    }

    public void deleteStaff(Long id) {
        staffRepository.deleteById(id);
    }

    private StaffDto mapToDto(Staff staff) {
        StaffDto dto = new StaffDto();
        dto.setId(staff.getId());
        dto.setUserId(staff.getUser() != null ? staff.getUser().getId() : null);
        dto.setFirstName(staff.getFirstName());
        dto.setLastName(staff.getLastName());
        dto.setPhone(staff.getPhone());
        dto.setDepartment(staff.getDepartment());
        dto.setSpecialization(staff.getSpecialization());
        return dto;
    }
}
