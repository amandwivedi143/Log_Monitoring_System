package com.logmonitor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import java.util.*;

@Service
public class SlackNotifier {

    @Value("${slack.webhook}")
    private String slackWebhook;

    public void send(String message) {
        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, String> body = new HashMap<>();
        body.put("text", "🤖 *AI Security Analysis*\n\n" + message);

        HttpEntity<Map<String, String>> request = new HttpEntity<>(body, headers);

        try {
            restTemplate.postForEntity(slackWebhook, request, String.class);
            System.out.println("Alert sent to Slack successfully");
        } catch (Exception e) {
            System.out.println("Failed to send to Slack: " + e.getMessage());
        }
    }
}
