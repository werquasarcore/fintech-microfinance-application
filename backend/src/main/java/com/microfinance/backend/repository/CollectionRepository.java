package com.microfinance.backend.repository;

import com.microfinance.backend.entity.Collection;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface CollectionRepository extends JpaRepository<Collection, Long> {
    Optional<Collection> findByCollectionId(String collectionId);
    boolean existsByCollectionId(String collectionId);
    List<Collection> findByLoanId(Long loanId);
    List<Collection> findByClientId(Long clientId);
    List<Collection> findByCollectionDate(LocalDate date);
}
