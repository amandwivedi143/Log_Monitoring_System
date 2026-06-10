# AI-Powered Linux Log Monitoring System

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=220&color=0:05050a,45:0f172a,100:00ff96&text=AI%20Security%20Operations%20Center&fontColor=ffffff&fontSize=42&animation=fadeIn&fontAlignY=38&desc=Linux%20logs%20%7C%20Loki%20%7C%20Promtail%20%7C%20Spring%20Boot%20%7C%20Groq%20AI%20%7C%20Slack%20Alerts&descAlignY=58&descSize=15" alt="AI Security Operations Center animated banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=22&duration=2500&pause=700&color=00FF96&center=true&vCenter=true&width=900&lines=Real-time+Linux+log+monitoring;AI-powered+incident+analysis;Grafana+alerting+with+Slack+delivery;Built+for+security+engineering+and+DevSecOps" alt="Animated project summary" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-21-ff6b35?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java 21" />
  <img src="https://img.shields.io/badge/Spring%20Boot-3.2-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot 3.2" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111111" alt="React" />
  <img src="https://img.shields.io/badge/Grafana-Loki-F46800?style=for-the-badge&logo=grafana&logoColor=white" alt="Grafana Loki" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker Compose" />
  <img src="https://img.shields.io/badge/Slack-Alerts-4A154B?style=for-the-badge&logo=slack&logoColor=white" alt="Slack Alerts" />
</p>

---

## Executive Summary

This project is a Linux-based Security Operations Center prototype that collects server logs, stores them in Grafana Loki, detects suspicious SSH authentication activity, sends the suspicious evidence to an AI analyser, and pushes actionable incident summaries to Slack.

It is designed to show end-to-end security engineering ability: log ingestion, observability, alerting, AI-assisted triage, backend API design, containerized deployment, and a live React dashboard for security operators.

## Recruiter Snapshot

| Area | What this project demonstrates |
| --- | --- |
| Security Engineering | Detects brute-force login behaviour from Linux authentication logs using Loki LogQL queries. |
| Backend Engineering | Java 21 + Spring Boot REST API with scheduled log analysis and service-layer separation. |
| AI Integration | Uses Groq LLM analysis to convert raw logs into concise incident reports. |
| Observability | Integrates Loki, Promtail, Grafana alert rules, alert history, and dashboard-friendly APIs. |
| Automation | Runs periodic detection every 5 minutes and sends Slack notifications without manual intervention. |
| DevOps | Docker Compose network with Loki, multiple Promtail source servers, and an AI analyser service. |
| Frontend | React SOC dashboard showing service health, risk level, monitored servers, suspicious logs, and latest AI output. |

## Live Project Evidence

### React SOC Dashboard

![Frontend SOC dashboard](docs/assets/frontend-soc-dashboard.png)

### Grafana Alert Rule: Brute Force Detection

![Grafana brute force alert rule](docs/assets/grafana-bruteforce-rule.png)

### Grafana Alert History

![Grafana alert history](docs/assets/grafana-alert-history.png)

### Slack Incident Delivery

| Firing alert | Resolved alert |
| --- | --- |
| ![Slack firing alert](docs/assets/slack-firing-alert.png) | ![Slack resolved alert](docs/assets/slack-resolved-alert.png) |

![Slack alert thread](docs/assets/slack-alert-thread.png)

## System Architecture

```mermaid
flowchart LR
    A[Linux Source Servers] --> B[Promtail Agents]
    B --> C[Grafana Loki]
    C --> D[Spring Boot AI Analyser]
    D --> E[Groq AI]
    E --> D
    D --> F[Slack Webhook Alerts]
    D --> G[React SOC Dashboard]
    C --> H[Grafana Alert Rules]
    H --> F
```

## How It Works

1. Linux server logs are collected from `/var/log/*` by Promtail.
2. Promtail ships logs to Loki over the internal Docker network.
3. Loki stores log streams with labels such as `job=varlogs` and `host=<server-name>`.
4. The Spring Boot analyser queries Loki for suspicious SSH activity:

```logql
{job="varlogs"} |= "Failed password"
```

5. When suspicious logs exist, the backend sends the raw evidence to Groq AI.
6. Groq returns a short security incident report containing attack type, source IP, risk level, and recommended action.
7. The backend stores the latest analysis in memory and sends the result to Slack.
8. The React dashboard polls the API and displays current health, risk posture, suspicious logs, and AI analysis.
9. Grafana alert rules provide additional visual monitoring and alert history.

## Key Features

- Linux log collection from `/var/log/*`
- Loki-based centralized log storage
- Promtail agents for multiple source servers
- LogQL brute-force detection query
- Scheduled analysis every 5 minutes
- Groq AI-powered cybersecurity incident summary
- Slack webhook notification delivery
- React dashboard for real-time SOC visibility
- REST API for logs, health, and AI analysis
- Dockerized backend deployment
- Grafana-compatible alerting workflow

## Technology Stack

| Layer | Technology |
| --- | --- |
| Runtime | Java 21 |
| Backend | Spring Boot 3.2 |
| Frontend | React, Axios |
| Log Store | Grafana Loki 2.9 |
| Log Collector | Grafana Promtail 2.9 |
| AI Provider | Groq OpenAI-compatible Chat Completions API |
| Alerting | Slack Webhook, Grafana Alerting |
| Deployment | Docker, Docker Compose |
| OS Target | Linux servers and Linux log paths |

## Repository Structure

```text
Log_Monitoring_System/
│
├── ai-analyser/
│   ├── Dockerfile
│   │   └── Docker container definition for the Spring Boot backend
│   ├── pom.xml
│   │   └── Maven project configuration and dependencies
│   └── src/main/java/com/logmonitor/
│       ├── AiAnalyserApplication.java
│       │   └── Spring Boot application entry point
│       ├── GroqAnalyser.java
│       │   └── AI-powered log analysis using Groq/OpenAI-compatible APIs
│       ├── LogController.java
│       │   └── REST API endpoints for health checks, logs, and AI analysis
│       ├── LogFetcher.java
│       │   └── Retrieves suspicious Linux logs from Loki
│       ├── LogMonitorScheduler.java
│       │   └── Scheduled task for periodic log analysis
│       └── SlackNotifier.java
│           └── Sends alerts and notifications to Slack channels
│
├── frontend/
│   ├── package.json
│   │   └── React application dependencies and scripts
│   └── src/
│       ├── App.js
│       │   └── Main dashboard component
│       ├── components/
│       │   └── Reusable UI components
│       ├── services/
│       │   └── API communication layer
│       ├── styles/
│       │   └── CSS and dashboard styling files
│       └── utils/
│           └── Helper functions and log-processing utilities
│
├── docs/
│   └── assets/
│       └── Screenshots and documentation images
│
├── docker-compose.yml
│   └── Multi-container deployment configuration
│
├── promtail-config.yml
│   └── Promtail configuration for Linux log collection
│
└── README.md
└── Project documentation, setup instructions, and usage guide

```

## Backend API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Checks whether the AI log monitor service is running. |
| `GET` | `/api/logs/recent` | Fetches recent Loki logs from the Linux log stream. |
| `GET` | `/api/logs/suspicious` | Fetches suspicious logs matching failed SSH password attempts. |
| `GET` | `/api/ai/latest` | Returns the latest AI-generated security analysis. |
| `POST` | `/api/ai/analyse` | Manually triggers AI analysis for suspicious logs. |

Example health check:

```bash
curl http://localhost:8085/api/health
```

Example manual AI analysis:

```bash
curl -X POST http://localhost:8085/api/ai/analyse
```

## Linux Setup Guide

### 1. Prerequisites

Install these on your Linux machine:

```bash
java -version
mvn -version
docker --version
docker compose version
node --version
npm --version
```

Recommended versions:

| Tool | Version |
| --- | --- |
| Java | 21+ |
| Maven | 3.9+ |
| Docker | 24+ |
| Docker Compose | v2+ |
| Node.js | 20+ |
| npm | 10+ |

### 2. Clone The Repository

```bash
git clone <your-repository-url>
cd Log_Monitoring_System
```

### 3. Configure Secrets

Export your Groq API key and Slack incoming webhook URL:

```bash
export GROQ_API_KEY="your_groq_api_key"
export SLACK_WEBHOOK="https://hooks.slack.com/services/your/webhook/url"
```

For a persistent Linux setup, add them to your shell profile:

```bash
nano ~/.bashrc
```

Add:

```bash
export GROQ_API_KEY="your_groq_api_key"
export SLACK_WEBHOOK="https://hooks.slack.com/services/your/webhook/url"
```

Then reload:

```bash
source ~/.bashrc
```

### 4. Build The AI Analyser Image

```bash
cd ai-analyser
mvn clean package -DskipTests
docker build -t ai-analyser:1.0.0 .
cd ..
```

### 5. Start Loki, Promtail, And AI Analyser

```bash
docker compose up -d
```

Check containers:

```bash
docker compose ps
```

Check service health:

```bash
curl http://localhost:8085/api/health
```

### 6. Start The React Dashboard

```bash
cd frontend
npm install
npm start
```

Open:

```text
http://localhost:3000
```

If Grafana is already using port `3000`, run the frontend on another port:

```bash
PORT=3001 npm start
```

## Grafana Setup

This repository includes Loki and Promtail. Grafana can be connected manually as the visualization and alerting layer.

Add Loki as a Grafana data source:

| Context | Loki URL |
| --- | --- |
| Grafana running on host Linux machine | `http://localhost:3100` |
| Grafana running inside same Docker network | `http://loki:3100` |

Example alert query:

```logql
count_over_time({job="varlogs"} |= "Failed password" [5m])
```

Suggested alert condition:

```text
Alert when query result is above 3
```

Suggested alert name:

```text
Brute force detection
```

## AI Analysis Prompt Design

The backend instructs the AI model to behave like a cybersecurity expert and return a compact incident report with:

- Attack Type
- Source IP
- Risk Level: LOW, MEDIUM, or HIGH
- Recommended Action

This makes the alert useful for real incident response instead of simply forwarding raw logs.

## Example Incident Flow

```text
Failed SSH login attempts appear in /var/log/auth.log
        ↓
Promtail ships logs to Loki
        ↓
Spring Boot scheduler queries Loki every 5 minutes
        ↓
Suspicious logs are sent to Groq AI
        ↓
AI returns a security summary
        ↓
Slack receives the alert
        ↓
React dashboard displays the latest analysis
```

## What Makes This Project Strong

- It solves a real security operations problem, not a toy CRUD workflow.
- It combines observability, security detection, AI triage, and alert delivery.
- It uses Linux-native log paths and realistic brute-force detection logic.
- It shows practical integration across backend, frontend, containers, and third-party APIs.
- It provides visual proof through Grafana, Slack, and dashboard screenshots.
- It is easy to explain in interviews because the architecture has a clear incident-response story.

## Resume-Ready Description

Built an AI-powered Linux log monitoring system that ingests server logs with Promtail, stores them in Grafana Loki, detects SSH brute-force activity with LogQL, analyzes suspicious events through Groq AI, sends incident summaries to Slack, and exposes a React SOC dashboard backed by a Java 21 Spring Boot API.

## Future Improvements

- Persist AI analysis history in PostgreSQL or MongoDB.
- Add JWT-based dashboard authentication.
- Add severity scoring based on source IP frequency and time window.
- Add Grafana provisioning files for automatic data source and alert setup.
- Add Docker Compose service for Grafana.
- Add unit and integration tests for Loki query handling and AI response parsing.
- Add CI pipeline for Maven build, frontend build, and Docker image validation.

## Project Status

The project currently supports:

- Dockerized Loki
- Multiple Promtail source-server containers
- Dockerized Spring Boot AI analyser
- Groq AI incident analysis
- Slack webhook alert delivery
- React dashboard polling backend APIs
- Grafana alerting workflow demonstrated through screenshots

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=120&section=footer&color=0:00ff96,100:05050a" alt="Footer animation" />
</p>
