export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh", width: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--bg-primary)",
    }}>
      <div style={{
        width: "100%", maxWidth: 440, margin: "0 16px",
        background: "var(--bg-card)",
        border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-lg)", padding: "32px",
      }}>
        <h1 style={{
          fontFamily: "var(--font-heading)", fontWeight: 700,
          fontSize: "1.5rem", color: "var(--text-primary)", marginBottom: 12,
        }}>
          404 — Page Not Found
        </h1>
        <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
          Did you forget to add the page to the router?
        </p>
      </div>
    </div>
  );
}
