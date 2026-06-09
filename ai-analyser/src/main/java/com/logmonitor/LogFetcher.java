package com.logmonitor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.net.URI;

@Service
public class LogFetcher {

    @Value("${loki.url}")
    private String lokiUrl;

    public String fetchSuspiciousLogs() {
        return fetchLogs("{job=\"varlogs\"} |= \"Failed password\"", "10", "5m");
    }

    public String fetchRecentLogs() {
        return fetchLogs("{job=\"varlogs\"}", "20", "10m");
    }

    private String fetchLogs(String query, String limit, String since) {
        RestTemplate restTemplate = new RestTemplate();
        try {
            String encodedQuery = java.net.URLEncoder.encode(query, "UTF-8");
            String url = lokiUrl + "/loki/api/v1/query_range"
                + "?query=" + encodedQuery
                + "&limit=" + limit
                + "&since=" + since;

            String response = restTemplate.getForObject(
                new URI(url), String.class
            );
            System.out.println("Loki response received");
            return response;
        } catch (Exception e) {
            System.out.println("Loki fetch error: " + e.getMessage());
            return null;
        }
    }
}
