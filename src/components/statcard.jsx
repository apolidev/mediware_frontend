export function StatCard({ label, value, delta }) {
  return (
    <div style={{
      background: "#ffffff05",
      border: "1px solid #ffffff0a",
      borderRadius: "14px",
      padding: "20px 22px",
    }}>
      <p style={{ margin: "0 0 8px", color: "#64748B", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "'DM Sans', sans-serif" }}>{label}</p>
      <p style={{ margin: "0 0 6px", color: "#F1F5F9", fontSize: "26px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif" }}>{value}</p>
      <p style={{ margin: 0, color: delta > 0 ? "#34D399" : "#F87171", fontSize: "12px", fontFamily: "'DM Sans', sans-serif" }}>
        {delta > 0 ? "↑" : "↓"} {Math.abs(delta)}% vs last month
      </p>
    </div>
  );
}