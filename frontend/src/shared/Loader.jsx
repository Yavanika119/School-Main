const Loader = ({ text = "Loading…" }) => (
  <div className="loader-overlay">
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div className="loader-spinner" />
      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{text}</span>
    </div>
  </div>
);

export default Loader;
