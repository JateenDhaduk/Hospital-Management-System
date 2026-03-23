package com.hms.backend.service;

import com.hms.backend.dto.MedicalRecordDto;
import com.hms.backend.entity.MedicalRecord;
import com.hms.backend.entity.Patient;
import com.hms.backend.entity.Staff;
import com.hms.backend.repository.MedicalRecordRepository;
import com.hms.backend.repository.PatientRepository;
import com.hms.backend.repository.StaffRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MedicalRecordService {

    private final MedicalRecordRepository medicalRecordRepository;
    private final PatientRepository patientRepository;
    private final StaffRepository staffRepository;

    public MedicalRecordDto addRecord(MedicalRecordDto dto) {
        Patient patient = patientRepository.findById(dto.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        Staff doctor = staffRepository.findById(dto.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        MedicalRecord record = MedicalRecord.builder()
                .patient(patient)
                .doctor(doctor)
                .recordDate(LocalDateTime.now())
                .diagnosis(dto.getDiagnosis())
                .treatment(dto.getTreatment())
                .prescription(dto.getPrescription())
                .build();

        return mapToDto(medicalRecordRepository.save(record));
    }

    public List<MedicalRecordDto> getRecordsByPatient(Long patientId) {
        return medicalRecordRepository.findByPatientId(patientId).stream()
                .map(this::mapToDto).collect(Collectors.toList());
    }

    public MedicalRecordDto getRecordById(Long id) {
        return medicalRecordRepository.findById(id).map(this::mapToDto)
                .orElseThrow(() -> new RuntimeException("Record not found"));
    }

    private MedicalRecordDto mapToDto(MedicalRecord record) {
        MedicalRecordDto dto = new MedicalRecordDto();
        dto.setId(record.getId());
        dto.setPatientId(record.getPatient().getId());
        dto.setPatientName(record.getPatient().getFirstName() + " " + record.getPatient().getLastName());
        dto.setDoctorId(record.getDoctor().getId());
        dto.setDoctorName(record.getDoctor().getFirstName() + " " + record.getDoctor().getLastName());
        dto.setRecordDate(record.getRecordDate());
        dto.setDiagnosis(record.getDiagnosis());
        dto.setTreatment(record.getTreatment());
        dto.setPrescription(record.getPrescription());
        return dto;
    }
}
