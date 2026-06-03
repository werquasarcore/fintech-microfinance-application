package com.microfinance.backend.dto.response;

public class DashboardSummaryResponse {
    private long totalRoutes;
    private long totalClients;
    private long totalActiveLoans;
    private double todayCollections;

    public DashboardSummaryResponse() {}

    public DashboardSummaryResponse(long totalRoutes, long totalClients, long totalActiveLoans, double todayCollections) {
        this.totalRoutes = totalRoutes;
        this.totalClients = totalClients;
        this.totalActiveLoans = totalActiveLoans;
        this.todayCollections = todayCollections;
    }

    // Getters and Setters
    public long getTotalRoutes() { return totalRoutes; }
    public void setTotalRoutes(long totalRoutes) { this.totalRoutes = totalRoutes; }

    public long getTotalClients() { return totalClients; }
    public void setTotalClients(long totalClients) { this.totalClients = totalClients; }

    public long getTotalActiveLoans() { return totalActiveLoans; }
    public void setTotalActiveLoans(long totalActiveLoans) { this.totalActiveLoans = totalActiveLoans; }

    public double getTodayCollections() { return todayCollections; }
    public void setTodayCollections(double todayCollections) { this.todayCollections = todayCollections; }
}
