package com.hms.backend.service;

import com.hms.backend.dto.PatientDto;
import com.hms.backend.entity.Patient;
import com.hms.backend.entity.User;
import com.hms.backend.repository.PatientRepository;
import com.hms.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PatientService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;

    public PatientDto createOrUpdatePatient(PatientDto dto) {
        Patient patient;

        if (dto.getUserId() != null) {
            User user = userRepository.findById(dto.getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            patient = patientRepository.findByUserId(user.getId()).orElse(new Patient());
            patient.setUser(user);
        } else if (dto.getId() != null) {
            patient = patientRepository.findById(dto.getId())
                    .orElse(new Patient());
        } else {
            patient = new Patient();
        }

        patient.setFirstName(dto.getFirstName());
        patient.setLastName(dto.getLastName());
        patient.setDateOfBirth(dto.getDateOfBirth());
        patient.setPhone(dto.getPhone());
        patient.setAddress(dto.getAddress());
        patient.setEmergencyContact(dto.getEmergencyContact());

        Patient saved = patientRepository.save(patient);
        return mapToDto(saved);
    }

    public List<PatientDto> getAllPatients() {
        return patientRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public PatientDto getPatientById(Long id) {
        return patientRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
    }

    public PatientDto getPatientByUserId(Long userId) {
        return patientRepository.findByUserId(userId).map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("Patient profile not found for user"));
    }

    public void deletePatient(Long id) {
        patientRepository.deleteById(id);
    }

    private PatientDto mapToDto(Patient patient) {
        PatientDto dto = new PatientDto();
        dto.setId(patient.getId());
        dto.setUserId(patient.getUser() != null ? patient.getUser().getId() : null);
        dto.setFirstName(patient.getFirstName());
        dto.setLastName(patient.getLastName());
        dto.setDateOfBirth(patient.getDateOfBirth());
        dto.setPhone(patient.getPhone());
        dto.setAddress(patient.getAddress());
        dto.setEmergencyContact(patient.getEmergencyContact());
        return dto;
    }
}
