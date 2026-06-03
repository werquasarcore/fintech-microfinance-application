package com.microfinance.backend.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CollectionRequest {

    @NotNull(message = "Loan ID is required")
    private Long loanId;

    @NotNull(message = "Client ID is required")
    private Long clientId;

    @NotBlank(message = "Collection Date is required")
    private String collectionDate; // YYYY-MM-DD

    @NotBlank(message = "Payment Type is required")
    private String paymentType; // REGULAR, ADVANCE, LATE

    @Min(value = 1, message = "Days credited must be at least 1")
    private int noOfDays;

    @Min(value = 1, message = "Amount collected must be greater than 0")
    private double amount;

    public CollectionRequest() {}

    // Getters and Setters
    public Long getLoanId() { return loanId; }
    public void setLoanId(Long loanId) { this.loanId = loanId; }

    public Long getClientId() { return clientId; }
    public void setClientId(Long clientId) { this.clientId = clientId; }

    public String getCollectionDate() { return collectionDate; }
    public void setCollectionDate(String collectionDate) { this.collectionDate = collectionDate; }

    public String getPaymentType() { return paymentType; }
    public void setPaymentType(String paymentType) { this.paymentType = paymentType; }

    public int getNoOfDays() { return noOfDays; }
    public void setNoOfDays(int noOfDays) { this.noOfDays = noOfDays; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }
}
