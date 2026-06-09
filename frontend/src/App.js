import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:8085/api";

function App() {
  const [health, setHealth] = useState(null);
  const [analysis, setAnalysis] = useState("No analysis yet");
  const [analysisTime, setAnalysisTime] = useState("");
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [attackCount, setAttackCount] = useState(0);
  const [serverCount, setServerCount] = useState(0);
  useEffect(() => {
    fetchHealth();
    fetchAnalysis();
    fetchLogs();
    const interval = setInterval(() => {
      fetchHealth();
      fetchAnalysis();
      fetchLogs();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchHealth = async () => {
    try {
      const res = await axios.get(`${API}/health`);
      setHealth(res.data);
    } catch (e) {
      setHealth({ status: "DOWN" });
    }
  };

  const fetchAnalysis = async () => {
    try {
      const res = await axios.get(`${API}/ai/latest`);
      setAnalysis(res.data.analysis);
      setAnalysisTime(res.data.timestamp);
    } catch (e) {}
  };

  const fetchLogs = async () => {
    try {
      const res = await axios.get(`${API}/logs/suspicious`);
      const outer = res.data;
      const raw = JSON.parse(outer.logs);
      const results = raw?.data?.result || [];
      const allLogs = [];
      const servers = new Set();
      results.forEach(stream => {
        stream.values.forEach(v => allLogs.push(v[1]));
        if (stream.stream?.host) {
          servers.add(stream.stream.host);
        } else if (stream.stream?.filename) {
          servers.add(stream.stream.filename);
        }
      });
      console.log("Servers found:", [...servers]);
      setLogs(allLogs.slice(0, 15));
      setAttackCount(allLogs.length);
      setServerCount(servers.size);
    } catch (e) {
      console.log("Error:", e);
    }
  };

  const triggerAnalysis = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/ai/analyse`);
      setAnalysis(res.data.analysis);
      setAnalysisTime(new Date().toString());
    } catch (e) {}
    setLoading(false);
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>🛡️ Security Operations Center</h1>
          <p style={styles.subtitle}>AI-Powered Log Monitoring System</p>
        </div>
        <div style={{
          ...styles.badge,
          background: health?.status === "UP" ? "#00ff9620" : "#ff555520",
          border: `1px solid ${health?.status === "UP" ? "#00ff96" : "#ff5555"}`
        }}>
          <span style={{
            color: health?.status === "UP" ? "#00ff96" : "#ff5555"
          }}>
            ● {health?.status === "UP" ? "SYSTEM ONLINE" : "SYSTEM OFFLINE"}
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{serverCount}</div>
          <div style={styles.statLabel}>Attacks Detected</div>
        </div>
        <div style={styles.statCard}>
          <div style={{ ...styles.statNumber, color: attackCount > 5 ? "#ff5555" : "#00ff96" }}>
            {attackCount > 5 ? "HIGH" : attackCount > 0 ? "MEDIUM" : "LOW"}
          </div>
          <div style={styles.statLabel}>Risk Level</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{serverCount}</div>
          <div style={styles.statLabel}>Servers Monitored</div>
        </div>
        <div style={styles.statCard}>
          <div style={{ ...styles.statNumber, color: "#00ff96" }}>ACTIVE</div>
          <div style={styles.statLabel}>AI Analyser</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.grid}>

        {/* Suspicious Logs */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>🚨 Suspicious Activity</h2>
            <span style={styles.liveTag}>LIVE</span>
          </div>
          <div style={styles.logBox}>
            {logs.length === 0 ? (
              <div style={styles.noLogs}>✅ No suspicious activity detected</div>
            ) : (
              logs.map((log, i) => (
                <div key={i} style={styles.logLine}>
                  <span style={styles.logIcon}>⚠</span>
                  <span style={styles.logText}>{log}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* AI Analysis */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h2 style={styles.cardTitle}>🤖 AI Security Analysis</h2>
            <button
              onClick={triggerAnalysis}
              disabled={loading}
              style={styles.button}
            >
              {loading ? "Analysing..." : "Run Analysis"}
            </button>
          </div>
          <div style={styles.analysisBox}>
            {analysis.split("\n").map((line, i) => (
              <p key={i} style={styles.analysisLine}>
                {line.replace(/\*\*/g, "")}
              </p>
            ))}
          </div>
          {analysisTime && (
            <div style={styles.timestamp}>Last updated: {analysisTime}</div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        Built with Java · Spring Boot · Loki · Groq AI · React
      </div>
    </div>
  );
}

const styles = {
  app: {
    background: "#05050a",
    minHeight: "100vh",
    color: "#fff",
    fontFamily: "'Courier New', monospace",
    padding: "24px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px",
    borderBottom: "1px solid #ffffff10",
    paddingBottom: "24px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#00ff96",
    margin: 0,
  },
  subtitle: {
    color: "#ffffff50",
    margin: "4px 0 0 0",
    fontSize: "14px",
  },
  badge: {
    padding: "10px 20px",
    borderRadius: "4px",
    fontSize: "13px",
    fontWeight: "700",
    letterSpacing: "2px",
  },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
    marginBottom: "24px",
  },
  statCard: {
    background: "#0d0d1a",
    border: "1px solid #ffffff10",
    borderRadius: "8px",
    padding: "20px",
    textAlign: "center",
  },
  statNumber: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#00ff96",
    marginBottom: "8px",
  },
  statLabel: {
    color: "#ffffff50",
    fontSize: "12px",
    letterSpacing: "2px",
    textTransform: "uppercase",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "24px",
  },
  card: {
    background: "#0d0d1a",
    border: "1px solid #ffffff10",
    borderRadius: "8px",
    padding: "24px",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "700",
    margin: 0,
    color: "#ffffff",
  },
  liveTag: {
    background: "#ff555520",
    border: "1px solid #ff5555",
    color: "#ff5555",
    padding: "4px 10px",
    fontSize: "11px",
    letterSpacing: "2px",
    borderRadius: "4px",
  },
  logBox: {
    height: "320px",
    overflowY: "auto",
    background: "#05050a",
    borderRadius: "4px",
    padding: "12px",
  },
  logLine: {
    display: "flex",
    gap: "8px",
    padding: "6px 0",
    borderBottom: "1px solid #ffffff08",
  },
  logIcon: {
    color: "#ff9900",
    flexShrink: 0,
  },
  logText: {
    color: "#ffffff80",
    fontSize: "12px",
    wordBreak: "break-all",
  },
  noLogs: {
    color: "#00ff96",
    textAlign: "center",
    paddingTop: "120px",
    fontSize: "14px",
  },
  analysisBox: {
    height: "280px",
    overflowY: "auto",
    background: "#05050a",
    borderRadius: "4px",
    padding: "16px",
  },
  analysisLine: {
    color: "#ffffff80",
    fontSize: "13px",
    lineHeight: "1.8",
    margin: "4px 0",
  },
  button: {
    background: "#00ff9620",
    border: "1px solid #00ff96",
    color: "#00ff96",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "1px",
  },
  timestamp: {
    color: "#ffffff30",
    fontSize: "11px",
    marginTop: "12px",
  },
  footer: {
    textAlign: "center",
    color: "#ffffff20",
    fontSize: "12px",
    marginTop: "32px",
    letterSpacing: "2px",
  },
};

export default App;
