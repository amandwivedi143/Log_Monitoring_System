import { styles } from "../styles/dashboardStyles";

function StatCard({ value, label, valueStyle }) {
  return (
    <div style={styles.statCard}>
      <div style={{ ...styles.statNumber, ...valueStyle }}>{value}</div>
      <div style={styles.statLabel}>{label}</div>
    </div>
  );
}

export default StatCard;
