import { styles } from "../styles/dashboardStyles";
import StatCard from "./StatCard";

function getRiskLevel(attackCount) {
  if (attackCount > 5) {
    return "HIGH";
  }

  if (attackCount > 0) {
    return "MEDIUM";
  }

  return "LOW";
}

function StatsGrid({ attackCount, serverCount }) {
  const riskLevel = getRiskLevel(attackCount);

  return (
    <div style={styles.statsRow}>
      <StatCard value={serverCount} label="Attacks Detected" />
      <StatCard
        value={riskLevel}
        label="Risk Level"
        valueStyle={{ color: attackCount > 5 ? "#ff5555" : "#00ff96" }}
      />
      <StatCard value={serverCount} label="Servers Monitored" />
      <StatCard
        value="ACTIVE"
        label="AI Analyser"
        valueStyle={{ color: "#00ff96" }}
      />
    </div>
  );
}

export default StatsGrid;
