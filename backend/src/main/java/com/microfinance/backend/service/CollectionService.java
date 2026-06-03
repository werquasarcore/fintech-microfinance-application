package com.microfinance.backend.service;

import com.microfinance.backend.entity.Collection;
import com.microfinance.backend.entity.Loan;
import com.microfinance.backend.repository.CollectionRepository;
import com.microfinance.backend.repository.LoanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class CollectionService {

    @Autowired
    private CollectionRepository collectionRepository;

    @Autowired
    private LoanRepository loanRepository;

    public List<Collection> getAllCollections() {
        return collectionRepository.findAll();
    }

    public List<Collection> getCollectionsByLoanId(Long loanId) {
        return collectionRepository.findByLoanId(loanId);
    }

    public List<Collection> getTodayCollections() {
        return collectionRepository.findByCollectionDate(LocalDate.now());
    }

    public Collection createCollection(Collection collection) {
        if (collectionRepository.existsByCollectionId(collection.getCollectionId())) {
            throw new RuntimeException("Collection ID " + collection.getCollectionId() + " already exists");
        }

        Loan loan = loanRepository.findById(collection.getLoanId())
                .orElseThrow(() -> new RuntimeException("Associated Loan not found with id " + collection.getLoanId()));

        double balanceBefore = loan.getOutstandingBalance();
        double collectedAmt = collection.getAmount();
        double balanceAfter = Math.max(0, balanceBefore - collectedAmt);

        // Amortize loan balance
        loan.setOutstandingBalance(balanceAfter);
        if (balanceAfter <= 0) {
            loan.setStatus("CLOSED");
        }
        loanRepository.save(loan);

        // Calculate Remaining Days
        // remaining_days = no_of_days - days_elapsed_with_payment
        List<Collection> previousCollections = collectionRepository.findByLoanId(collection.getLoanId());
        int totalDaysCredited = previousCollections.stream()
                .mapToInt(Collection::getNoOfDays)
                .sum() + collection.getNoOfDays();

        int remainingDays = Math.max(0, loan.getNoOfDays() - totalDaysCredited);

        collection.setBalanceAfter(balanceAfter);
        collection.setRemainingDays(remainingDays);

        return collectionRepository.save(collection);
    }
}
