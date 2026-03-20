// src/components/StatsBar.jsx
export default function StatsBar({ stats, total }) {
  if (!stats) return null;

  const fmt = (n) =>
    n != null
      ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n)
      : "—";

  const cards = [
    { label: "Total People",  value: total ?? stats.total, accent: "#2563EB" },
    { label: "Avg Salary",    value: fmt(stats.avg_salary), accent: "#16A34A" },
    { label: "Top Salary",    value: fmt(stats.max_salary), accent: "#DC2626" },
    { label: "States",        value: stats.state_count ?? "—", accent: "#9333EA" },
  ];

  return (
    <div style={styles.row}>
      {cards.map(({ label, value, accent }) => (
        <div key={label} style={styles.card}>
          <div style={styles.label}>{label}</div>
          <div style={{ ...styles.value, color: accent }}>{value}</div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  row: {
    display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
    gap: 14, margin: "0 0 24px",
  },
  card: {
    background: "#fff", borderRadius: 12,
    border: "1px solid #F3F4F6",
    padding: "16px 20px",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  },
  label: { fontSize: 12, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 },
  value: { fontSize: 26, fontWeight: 800, fontFamily: "'DM Sans', sans-serif", letterSpacing: "-0.02em" },
};
