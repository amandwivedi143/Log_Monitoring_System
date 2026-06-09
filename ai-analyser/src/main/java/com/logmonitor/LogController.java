package com.logmonitor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class LogController {

    @Autowired
    private LogFetcher logFetcher;

    @Autowired
    private GroqAnalyser groqAnalyser;

    // Store latest AI analysis in memory
    private String latestAnalysis = "No analysis yet";
    private String latestTimestamp = "";

    @GetMapping("/logs/recent")
    public ResponseEntity<Map<String, Object>> getRecentLogs() {
        Map<String, Object> response = new HashMap<>();
        try {
            String logs = logFetcher.fetchRecentLogs();
            response.put("status", "success");
            response.put("logs", logs);
            response.put("timestamp", new Date().toString());
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping("/logs/suspicious")
    public ResponseEntity<Map<String, Object>> getSuspiciousLogs() {
        Map<String, Object> response = new HashMap<>();
        try {
            String logs = logFetcher.fetchSuspiciousLogs();
            response.put("status", "success");
            response.put("logs", logs);
            response.put("timestamp", new Date().toString());
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping("/ai/latest")
    public ResponseEntity<Map<String, Object>> getLatestAnalysis() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "success");
        response.put("analysis", latestAnalysis);
        response.put("timestamp", latestTimestamp);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/ai/analyse")
    public ResponseEntity<Map<String, Object>> analyseNow() {
        Map<String, Object> response = new HashMap<>();
        try {
            String logs = logFetcher.fetchSuspiciousLogs();
            if (logs != null && !logs.contains("\"result\":[]")) {
                latestAnalysis = groqAnalyser.analyse(logs);
                latestTimestamp = new Date().toString();
                response.put("status", "success");
                response.put("analysis", latestAnalysis);
            } else {
                response.put("status", "success");
                response.put("analysis", "No suspicious activity detected");
            }
        } catch (Exception e) {
            response.put("status", "error");
            response.put("message", e.getMessage());
        }
        return ResponseEntity.ok(response);
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "AI Log Monitor");
        response.put("timestamp", new Date().toString());
        return ResponseEntity.ok(response);
    }

    public void updateLatestAnalysis(String analysis) {
        this.latestAnalysis = analysis;
        this.latestTimestamp = new Date().toString();
    }
}
