package com.microfinance.backend.controller;

import com.microfinance.backend.dto.response.DashboardSummaryResponse;
import com.microfinance.backend.entity.Collection;
import com.microfinance.backend.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @GetMapping("/dashboard-summary")
    public ResponseEntity<DashboardSummaryResponse> getDashboardSummary() {
        DashboardSummaryResponse summary = reportService.getDashboardSummary();
        return ResponseEntity.ok(summary);
    }

    @GetMapping("/routes-summary")
    public List<Map<String, Object>> getRoutesSummary() {
        return reportService.getRoutesSummaryReport();
    }

    @GetMapping("/clients-by-route")
    public List<Map<String, Object>> getClientsByRoute(
            @RequestParam(value = "routeId", required = false) Long routeId,
            @RequestParam(value = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(value = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return reportService.getClientsByRouteReport(routeId, start, end);
    }

    @GetMapping("/client-detail")
    public ResponseEntity<?> getClientDetail(
            @RequestParam("routeId") Long routeId,
            @RequestParam("clientId") Long clientId) {
        try {
            Map<String, Object> detail = reportService.getClientDetailReport(routeId, clientId);
            return ResponseEntity.ok(detail);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/collections")
    public List<Collection> getCollectionsFiltered(
            @RequestParam(value = "routeId", required = false) Long routeId,
            @RequestParam(value = "clientId", required = false) Long clientId,
            @RequestParam(value = "type", required = false) String type,
            @RequestParam(value = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(value = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return reportService.getCollectionsReport(routeId, clientId, type, start, end);
    }
}
