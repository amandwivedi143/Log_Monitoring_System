import { styles } from "../styles/dashboardStyles";

function Header({ health }) {
  const isOnline = health?.status === "UP";

  return (
    <div style={styles.header}>
      <div>
        <h1 style={styles.title}>
          {"\uD83D\uDEE1\uFE0F"} Security Operations Center
        </h1>
        <p style={styles.subtitle}>AI-Powered Log Monitoring System</p>
      </div>
      <div
        style={{
          ...styles.badge,
          background: isOnline ? "#00ff9620" : "#ff555520",
          border: `1px solid ${isOnline ? "#00ff96" : "#ff5555"}`,
        }}
      >
        <span
          style={{
            color: isOnline ? "#00ff96" : "#ff5555",
          }}
        >
          {"\u25CF"} {isOnline ? "SYSTEM ONLINE" : "SYSTEM OFFLINE"}
        </span>
      </div>
    </div>
  );
}

export default Header;
