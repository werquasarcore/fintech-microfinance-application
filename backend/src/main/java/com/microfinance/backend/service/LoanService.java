package com.microfinance.backend.service;

import com.microfinance.backend.entity.Loan;
import com.microfinance.backend.entity.Collection;
import com.microfinance.backend.repository.LoanRepository;
import com.microfinance.backend.repository.CollectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class LoanService {

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private CollectionRepository collectionRepository;

    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }

    public Optional<Loan> getLoanById(Long id) {
        return loanRepository.findById(id);
    }

    public List<Loan> getLoansByClientId(Long clientId) {
        return loanRepository.findByClientId(clientId);
    }

    public Loan createLoan(Loan loan) {
        if (loanRepository.existsByLoanId(loan.getLoanId())) {
            throw new RuntimeException("Loan ID " + loan.getLoanId() + " already exists");
        }

        // Auto-calculate end_date = start_date + no_of_days
        if (loan.getStartDate() != null && loan.getNoOfDays() > 0) {
            if ("MONTHLY".equalsIgnoreCase(loan.getPaymentCycle())) {
                loan.setEndDate(loan.getStartDate().plusMonths(loan.getNoOfDays()));
            } else {
                loan.setEndDate(loan.getStartDate().plusDays(loan.getNoOfDays()));
            }
        }

        loan.setOutstandingBalance(loan.getLoanAmount());
        loan.setStatus("ACTIVE");

        return loanRepository.save(loan);
    }

    public Loan updateLoan(Long id, Loan updated) {
        Loan loan = loanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Loan not found with id " + id));

        loan.setStartDate(updated.getStartDate());
        loan.setLoanAmount(updated.getLoanAmount());
        loan.setPaymentCycle(updated.getPaymentCycle());
        loan.setNoOfDays(updated.getNoOfDays());
        loan.setIssueDate(updated.getIssueDate());
        
        if (loan.getStartDate() != null && loan.getNoOfDays() > 0) {
            if ("MONTHLY".equalsIgnoreCase(loan.getPaymentCycle())) {
                loan.setEndDate(loan.getStartDate().plusMonths(loan.getNoOfDays()));
            } else {
                loan.setEndDate(loan.getStartDate().plusDays(loan.getNoOfDays()));
            }
        }

        return loanRepository.save(loan);
    }

    public String getLoanStatus(Long id) {
        Loan loan = loanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Loan not found with id " + id));

        if ("CLOSED".equalsIgnoreCase(loan.getStatus()) || loan.getOutstandingBalance() <= 0) {
            return "GREEN";
        }

        List<Collection> collections = collectionRepository.findByLoanId(id);
        LocalDate today = LocalDate.now();

        if ("DAILY".equalsIgnoreCase(loan.getPaymentCycle())) {
            if (collections.isEmpty()) {
                long daysSinceStart = ChronoUnit.DAYS.between(loan.getStartDate(), today);
                return daysSinceStart >= 2 ? "RED" : "GREEN";
            } else {
                // Get latest collection date
                LocalDate latestCollectionDate = collections.stream()
                        .map(Collection::getCollectionDate)
                        .max(LocalDate::compareTo)
                        .orElse(loan.getStartDate());
                long daysSinceLastPayment = ChronoUnit.DAYS.between(latestCollectionDate, today);
                return daysSinceLastPayment >= 2 ? "RED" : "GREEN";
            }
        } else if ("MONTHLY".equalsIgnoreCase(loan.getPaymentCycle())) {
            if (collections.isEmpty()) {
                long monthsSinceStart = ChronoUnit.MONTHS.between(loan.getStartDate(), today);
                return monthsSinceStart >= 1 ? "RED" : "GREEN";
            } else {
                LocalDate latestCollectionDate = collections.stream()
                        .map(Collection::getCollectionDate)
                        .max(LocalDate::compareTo)
                        .orElse(loan.getStartDate());
                long monthsSinceLastPayment = ChronoUnit.MONTHS.between(latestCollectionDate, today);
                return monthsSinceLastPayment >= 1 ? "RED" : "GREEN";
            }
        }

        return "GREEN";
    }
}
