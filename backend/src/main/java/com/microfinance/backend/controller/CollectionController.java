package com.microfinance.backend.controller;

import com.microfinance.backend.entity.Collection;
import com.microfinance.backend.dto.request.CollectionRequest;
import com.microfinance.backend.service.CollectionService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/collections")
@CrossOrigin(origins = "*")
public class CollectionController {

    @Autowired
    private CollectionService collectionService;

    @GetMapping
    public List<Collection> getAllCollections() {
        return collectionService.getAllCollections();
    }

    @PostMapping
    public ResponseEntity<?> createCollection(@Valid @RequestBody CollectionRequest request) {
        try {
            Collection col = new Collection();
            col.setCollectionId(GENERATE_COLL_CODE());
            col.setLoanId(request.getLoanId());
            col.setClientId(request.getClientId());
            col.setCollectionDate(LocalDate.parse(request.getCollectionDate()));
            col.setPaymentType(request.getPaymentType().toUpperCase());
            col.setNoOfDays(request.getNoOfDays());
            col.setAmount(request.getAmount());

            Collection saved = collectionService.createCollection(col);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/loan/{loanId}")
    public List<Collection> getCollectionsByLoanId(@PathVariable("loanId") Long loanId) {
        return collectionService.getCollectionsByLoanId(loanId);
    }

    @GetMapping("/today")
    public List<Collection> getTodayCollections() {
        return collectionService.getTodayCollections();
    }

    private String GENERATE_COLL_CODE() {
        return "T" + String.valueOf(System.currentTimeMillis()).substring(7);
    }
}
