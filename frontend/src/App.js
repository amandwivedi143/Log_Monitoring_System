import { useCallback, useEffect, useState } from "react";
import AiAnalysisCard from "./components/AiAnalysisCard";
import Footer from "./components/Footer";
import Header from "./components/Header";
import StatsGrid from "./components/StatsGrid";
import SuspiciousLogsCard from "./components/SuspiciousLogsCard";
import {
  getHealth,
  getLatestAnalysis,
  getSuspiciousLogs,
  runAnalysis,
} from "./services/securityApi";
import { styles } from "./styles/dashboardStyles";
import { parseSuspiciousLogs } from "./utils/logs";

function App() {
  const [health, setHealth] = useState(null);
  const [analysis, setAnalysis] = useState("No analysis yet");
  const [analysisTime, setAnalysisTime] = useState("");
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [attackCount, setAttackCount] = useState(0);
  const [serverCount, setServerCount] = useState(0);

  const fetchHealth = useCallback(async () => {
    try {
      const res = await getHealth();
      setHealth(res.data);
    } catch (e) {
      setHealth({ status: "DOWN" });
    }
  }, []);

  const fetchAnalysis = useCallback(async () => {
    try {
      const res = await getLatestAnalysis();
      setAnalysis(res.data.analysis);
      setAnalysisTime(res.data.timestamp);
    } catch (e) {}
  }, []);

  const fetchLogs = useCallback(async () => {
    try {
      const res = await getSuspiciousLogs();
      const parsedLogs = parseSuspiciousLogs(res.data);

      setLogs(parsedLogs.logs.slice(0, 15));
      setAttackCount(parsedLogs.logs.length);
      setServerCount(parsedLogs.serverCount);
    } catch (e) {
      console.log("Error:", e);
    }
  }, []);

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
  }, [fetchAnalysis, fetchHealth, fetchLogs]);

  const triggerAnalysis = async () => {
    setLoading(true);

    try {
      const res = await runAnalysis();
      setAnalysis(res.data.analysis);
      setAnalysisTime(new Date().toString());
    } catch (e) {}

    setLoading(false);
  };

  return (
    <div style={styles.app}>
      <Header health={health} />
      <StatsGrid attackCount={attackCount} serverCount={serverCount} />

      <div style={styles.grid}>
        <SuspiciousLogsCard logs={logs} />
        <AiAnalysisCard
          analysis={analysis}
          analysisTime={analysisTime}
          loading={loading}
          onRunAnalysis={triggerAnalysis}
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;
