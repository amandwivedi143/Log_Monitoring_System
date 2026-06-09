package com.logmonitor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class AiAnalyserApplication {
    public static void main(String[] args) {
        SpringApplication.run(AiAnalyserApplication.class, args);
    }
}
