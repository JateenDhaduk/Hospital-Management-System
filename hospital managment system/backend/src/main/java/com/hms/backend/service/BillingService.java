package com.hms.backend.service;

import com.hms.backend.dto.BillDto;
import com.hms.backend.entity.Bill;
import com.hms.backend.entity.Patient;
import com.hms.backend.entity.PaymentStatus;
import com.hms.backend.repository.BillRepository;
import com.hms.backend.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BillingService {

    private final BillRepository billRepository;
    private final PatientRepository patientRepository;

    public BillDto generateBill(BillDto dto) {
        Patient patient = patientRepository.findById(dto.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient not found"));

        Bill bill = Bill.builder()
                .patient(patient)
                .billDate(LocalDateTime.now())
                .services(dto.getServices())
                .totalAmount(dto.getTotalAmount())
                .discount(dto.getDiscount() != null ? dto.getDiscount() : 0.0)
                .amountPaid(dto.getAmountPaid() != null ? dto.getAmountPaid() : 0.0)
                .status(determineStatus(dto.getTotalAmount(), dto.getDiscount(), dto.getAmountPaid()))
                .build();

        return mapToDto(billRepository.save(bill));
    }

    public BillDto updatePayment(Long billId, Double amountPaid) {
        Bill bill = billRepository.findById(billId)
                .orElseThrow(() -> new RuntimeException("Bill not found"));

        bill.setAmountPaid(bill.getAmountPaid() + amountPaid);
        bill.setStatus(determineStatus(bill.getTotalAmount(), bill.getDiscount(), bill.getAmountPaid()));
        
        return mapToDto(billRepository.save(bill));
    }

    public List<BillDto> getBillsByPatient(Long patientId) {
        return billRepository.findByPatientId(patientId).stream()
                .map(this::mapToDto).collect(Collectors.toList());
    }

    public List<BillDto> getAllBills() {
        return billRepository.findAll().stream()
                .map(this::mapToDto).collect(Collectors.toList());
    }

    private PaymentStatus determineStatus(Double total, Double discount, Double paid) {
        double payable = total - (discount != null ? discount : 0.0);
        if (paid == null || paid == 0) return PaymentStatus.UNPAID;
        if (paid >= payable) return PaymentStatus.PAID;
        return PaymentStatus.PARTIALLY_PAID;
    }

    private BillDto mapToDto(Bill bill) {
        BillDto dto = new BillDto();
        dto.setId(bill.getId());
        dto.setPatientId(bill.getPatient().getId());
        dto.setPatientName(bill.getPatient().getFirstName() + " " + bill.getPatient().getLastName());
        dto.setBillDate(bill.getBillDate());
        dto.setServices(bill.getServices());
        dto.setTotalAmount(bill.getTotalAmount());
        dto.setDiscount(bill.getDiscount());
        dto.setAmountPaid(bill.getAmountPaid());
        dto.setStatus(bill.getStatus());
        return dto;
    }
}
