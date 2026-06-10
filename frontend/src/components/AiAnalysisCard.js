import { styles } from "../styles/dashboardStyles";

function AiAnalysisCard({ analysis, analysisTime, loading, onRunAnalysis }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <h2 style={styles.cardTitle}>{"\uD83E\uDD16"} AI Security Analysis</h2>
        <button onClick={onRunAnalysis} disabled={loading} style={styles.button}>
          {loading ? "Analysing..." : "Run Analysis"}
        </button>
      </div>
      <div style={styles.analysisBox}>
        {analysis.split("\n").map((line, index) => (
          <p key={`${line}-${index}`} style={styles.analysisLine}>
            {line.replace(/\*\*/g, "")}
          </p>
        ))}
      </div>
      {analysisTime && (
        <div style={styles.timestamp}>Last updated: {analysisTime}</div>
      )}
    </div>
  );
}

export default AiAnalysisCard;
