export default function AgentOutput({ title, content }) {
  return (
    <div
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--card-border)",
        borderRadius: "var(--radius)",
        padding: 24,
        marginBottom: 32,
        boxShadow: "var(--card-shadow)",
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: 12, fontSize: 18 }}>
        {title}
      </h2>

      <pre>{content || "No output yet."}</pre>
    </div>
  );
}

