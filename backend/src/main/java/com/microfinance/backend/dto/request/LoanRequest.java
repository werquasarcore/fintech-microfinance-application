package com.microfinance.backend.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class LoanRequest {

    @NotNull(message = "Client ID is required")
    private Long clientId;

    @NotBlank(message = "Start Date is required")
    private String startDate; // YYYY-MM-DD

    @Min(value = 1, message = "Loan amount must be greater than 0")
    private double loanAmount;

    @NotBlank(message = "Payment cycle is required")
    private String paymentCycle; // DAILY, MONTHLY

    @Min(value = 1, message = "Duration must be at least 1 day/month")
    private int noOfDays;

    @NotBlank(message = "Issue Date is required")
    private String issueDate; // YYYY-MM-DD

    public LoanRequest() {}

    // Getters and Setters
    public Long getClientId() { return clientId; }
    public void setClientId(Long clientId) { this.clientId = clientId; }

    public String getStartDate() { return startDate; }
    public void setStartDate(String startDate) { this.startDate = startDate; }

    public double getLoanAmount() { return loanAmount; }
    public void setLoanAmount(double loanAmount) { this.loanAmount = loanAmount; }

    public String getPaymentCycle() { return paymentCycle; }
    public void setPaymentCycle(String paymentCycle) { this.paymentCycle = paymentCycle; }

    public int getNoOfDays() { return noOfDays; }
    public void setNoOfDays(int noOfDays) { this.noOfDays = noOfDays; }

    public String getIssueDate() { return issueDate; }
    public void setIssueDate(String issueDate) { this.issueDate = issueDate; }
}
