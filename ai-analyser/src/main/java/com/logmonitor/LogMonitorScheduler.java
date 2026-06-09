package com.logmonitor;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class LogMonitorScheduler {

    @Autowired
    private LogFetcher logFetcher;

    @Autowired
    private GroqAnalyser groqAnalyser;

    @Autowired
    private SlackNotifier slackNotifier;

    @Autowired
    private LogController logController;

    @Scheduled(fixedRate = 300000)
    public void monitorLogs() {
        System.out.println("Checking for suspicious logs...");
        String logs = logFetcher.fetchSuspiciousLogs();

        if (logs != null && !logs.contains("\"result\":[]")) {
            System.out.println("Suspicious logs found. Sending to AI...");
            String summary = groqAnalyser.analyse(logs);
            System.out.println("AI Summary: " + summary);
            logController.updateLatestAnalysis(summary);
            slackNotifier.send(summary);
        } else {
            System.out.println("No suspicious activity detected.");
        }
    }
}
