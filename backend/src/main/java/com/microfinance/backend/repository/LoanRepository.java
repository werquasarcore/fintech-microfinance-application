package com.microfinance.backend.repository;

import com.microfinance.backend.entity.Loan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface LoanRepository extends JpaRepository<Loan, Long> {
    Optional<Loan> findByLoanId(String loanId);
    boolean existsByLoanId(String loanId);
    List<Loan> findByClientId(Long clientId);
    Optional<Loan> findFirstByClientIdAndStatusOrderByIdDesc(Long clientId, String status);
}
