import { styles } from "../styles/dashboardStyles";

function SuspiciousLogsCard({ logs }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h2 style={styles.cardTitle}>{"\uD83D\uDEA8"} Suspicious Activity</h2>
        <span style={styles.liveTag}>LIVE</span>
      </div>
      <div style={styles.logBox}>
        {logs.length === 0 ? (
          <div style={styles.noLogs}>
            {"\u2705"} No suspicious activity detected
          </div>
        ) : (
          logs.map((log, index) => (
            <div key={`${log}-${index}`} style={styles.logLine}>
              <span style={styles.logIcon}>{"\u26A0"}</span>
              <span style={styles.logText}>{log}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SuspiciousLogsCard;
