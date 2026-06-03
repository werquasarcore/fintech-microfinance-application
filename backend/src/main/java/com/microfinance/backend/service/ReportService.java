package com.microfinance.backend.service;

import com.microfinance.backend.dto.response.DashboardSummaryResponse;
import com.microfinance.backend.entity.Client;
import com.microfinance.backend.entity.Collection;
import com.microfinance.backend.entity.Route;
import com.microfinance.backend.entity.Loan;
import com.microfinance.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class ReportService {

    @Autowired
    private RouteRepository routeRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private CollectionRepository collectionRepository;

    @Autowired
    private LoanService loanService;

    public DashboardSummaryResponse getDashboardSummary() {
        long totalRoutes = routeRepository.count();
        long totalClients = clientRepository.count();
        
        long totalActiveLoans = loanRepository.findAll().stream()
                .filter(l -> "ACTIVE".equalsIgnoreCase(l.getStatus()))
                .count();

        double todayCollections = collectionRepository.findByCollectionDate(LocalDate.now()).stream()
                .mapToDouble(Collection::getAmount)
                .sum();

        return new DashboardSummaryResponse(totalRoutes, totalClients, totalActiveLoans, todayCollections);
    }

    public List<Map<String, Object>> getRoutesSummaryReport() {
        List<Route> routes = routeRepository.findAll();
        return routes.stream().map(r -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id", r.getId());
            map.put("routeId", r.getRouteId());
            map.put("routeName", r.getRouteName());
            
            long count = clientRepository.findByRouteId(r.getId()).size();
            map.put("clientCount", count);
            return map;
        }).collect(Collectors.toList());
    }

    public List<Map<String, Object>> getClientsByRouteReport(Long routeId, LocalDate start, LocalDate end) {
        List<Client> clients = routeId != null 
                ? clientRepository.findByRouteId(routeId)
                : clientRepository.findAll();

        return clients.stream()
                .filter(c -> {
                    LocalDate regDate = c.getCreatedAt().toLocalDate();
                    boolean matchStart = start == null || !regDate.isBefore(start);
                    boolean matchEnd = end == null || !regDate.isAfter(end);
                    return matchStart && matchEnd;
                })
                .map(c -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("clientId", c.getClientId());
                    map.put("clientName", c.getClientName());
                    map.put("contactNo", c.getContactNo());
                    map.put("businessName", c.getBusinessName());

                    // Get latest loan details
                    Optional<Loan> activeLoanOpt = loanRepository.findFirstByClientIdAndStatusOrderByIdDesc(c.getId(), "ACTIVE");
                    if (activeLoanOpt.isPresent()) {
                        Loan loan = activeLoanOpt.get();
                        map.put("loanAmount", loan.getLoanAmount());
                        map.put("balance", loan.getOutstandingBalance());
                        map.put("remainingDays", collectionRepository.findByLoanId(loan.getId()).stream()
                                .map(Collection::getRemainingDays)
                                .min(Integer::compareTo)
                                .orElse(loan.getNoOfDays()));
                        map.put("status", loanService.getLoanStatus(loan.getId()));
                    } else {
                        map.put("loanAmount", 0.0);
                        map.put("balance", 0.0);
                        map.put("remainingDays", 0);
                        map.put("status", "GREEN");
                    }
                    return map;
                })
                .collect(Collectors.toList());
    }

    public Map<String, Object> getClientDetailReport(Long routeId, Long clientId) {
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        Map<String, Object> report = new HashMap<>();
        report.put("clientId", client.getClientId());
        report.put("clientName", client.getClientName());
        report.put("contactNo", client.getContactNo());
        report.put("businessName", client.getBusinessName());
        report.put("bizAddress", client.getBizDoorNo() + " " + client.getBizAddressLine1() + " " + client.getBizTown());

        Optional<Loan> activeLoanOpt = loanRepository.findFirstByClientIdAndStatusOrderByIdDesc(client.getId(), "ACTIVE");
        if (activeLoanOpt.isPresent()) {
            Loan loan = activeLoanOpt.get();
            report.put("loanId", loan.getLoanId());
            report.put("loanAmount", loan.getLoanAmount());
            report.put("balance", loan.getOutstandingBalance());
            report.put("paymentCycle", loan.getPaymentCycle());
            report.put("noOfDays", loan.getNoOfDays());
            report.put("startDate", loan.getStartDate());
            report.put("endDate", loan.getEndDate());
            report.put("status", loanService.getLoanStatus(loan.getId()));

            List<Collection> history = collectionRepository.findByLoanId(loan.getId());
            report.put("collectionsHistory", history);
        } else {
            report.put("loanAmount", 0.0);
            report.put("balance", 0.0);
            report.put("status", "GREEN");
            report.put("collectionsHistory", Collections.emptyList());
        }

        return report;
    }

    public List<Collection> getCollectionsReport(Long routeId, Long clientId, String type, LocalDate start, LocalDate end) {
        List<Collection> list = collectionRepository.findAll();

        return list.stream()
                .filter(col -> {
                    boolean matchRoute = routeId == null || col.getRouteId().equals(routeId);
                    boolean matchClient = clientId == null || col.getClientId().equals(clientId);
                    boolean matchType = "ALL".equalsIgnoreCase(type) || type == null || col.getPaymentType().equalsIgnoreCase(type);
                    
                    boolean matchStart = start == null || !col.getCollectionDate().isBefore(start);
                    boolean matchEnd = end == null || !col.getCollectionDate().isAfter(end);

                    return matchRoute && matchClient && matchType && matchStart && matchEnd;
                })
                .collect(Collectors.toList());
    }
}
