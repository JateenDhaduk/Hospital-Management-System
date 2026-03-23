package com.hms.backend.controller;

import com.hms.backend.dto.BillDto;
import com.hms.backend.service.BillingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/billing")
@RequiredArgsConstructor
public class BillingController {

    private final BillingService billingService;

    @PostMapping
    public ResponseEntity<BillDto> generateBill(@RequestBody BillDto dto) {
        return ResponseEntity.ok(billingService.generateBill(dto));
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<BillDto> updatePayment(@PathVariable Long id, @RequestParam Double amountPaid) {
        return ResponseEntity.ok(billingService.updatePayment(id, amountPaid));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<BillDto>> getBillsByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(billingService.getBillsByPatient(patientId));
    }

    @GetMapping
    public ResponseEntity<List<BillDto>> getAllBills() {
        return ResponseEntity.ok(billingService.getAllBills());
    }
}
