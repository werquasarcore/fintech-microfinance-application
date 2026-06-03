package com.microfinance.backend.controller;

import com.microfinance.backend.entity.Loan;
import com.microfinance.backend.dto.request.LoanRequest;
import com.microfinance.backend.service.LoanService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/loans")
@CrossOrigin(origins = "*")
public class LoanController {

    @Autowired
    private LoanService loanService;

    @GetMapping
    public List<Loan> getAllLoans() {
        return loanService.getAllLoans();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Loan> getLoanById(@PathVariable("id") Long id) {
        return loanService.getLoanById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/client/{clientId}")
    public List<Loan> getLoansByClientId(@PathVariable("clientId") Long clientId) {
        return loanService.getLoansByClientId(clientId);
    }

    @PostMapping
    public ResponseEntity<?> createLoan(@Valid @RequestBody LoanRequest request) {
        try {
            Loan loan = new Loan();
            loan.setLoanId(UUID_RANDOM_CODE()); // Generate unique loan code or let it be passed
            loan.setClientId(request.getClientId());
            loan.setStartDate(LocalDate.parse(request.getStartDate()));
            loan.setLoanAmount(request.getLoanAmount());
            loan.setPaymentCycle(request.getPaymentCycle().toUpperCase());
            loan.setNoOfDays(request.getNoOfDays());
            loan.setIssueDate(LocalDate.parse(request.getIssueDate()));
            
            Loan saved = loanService.createLoan(loan);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateLoan(@PathVariable("id") Long id, @Valid @RequestBody LoanRequest request) {
        try {
            Loan loan = new Loan();
            loan.setStartDate(LocalDate.parse(request.getStartDate()));
            loan.setLoanAmount(request.getLoanAmount());
            loan.setPaymentCycle(request.getPaymentCycle().toUpperCase());
            loan.setNoOfDays(request.getNoOfDays());
            loan.setIssueDate(LocalDate.parse(request.getIssueDate()));

            Loan updated = loanService.updateLoan(id, loan);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/{id}/status")
    public ResponseEntity<?> getLoanStatus(@PathVariable("id") Long id) {
        try {
            String status = loanService.getLoanStatus(id);
            return ResponseEntity.ok(Map.of("status", status));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    private String UUID_RANDOM_CODE() {
        // Generate random 6-character unique alphanumeric string prefix
        return "L" + String.valueOf(System.currentTimeMillis()).substring(7);
    }
}
