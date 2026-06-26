export default function ClientLogos() {
  const logos = ["Stripe","Databricks","Snowflake","Palantir","Confluent","Elastic","MongoDB","Grafana"];

  return (
    <section
      aria-label="Trusted by"
      style={{
        padding: "48px 0",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
        overflow: "hidden",
        background: "var(--bg-secondary)",
      }}
      id="integrations"
    >
      <div className="section-container" style={{ textAlign: "center", marginBottom: 32 }}>
        <p style={{
          fontSize: "0.75rem", color: "var(--text-muted)",
          fontFamily: "var(--font-heading)", letterSpacing: "0.12em",
          textTransform: "uppercase", fontWeight: 600,
        }}>
          Trusted by engineering teams at
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", overflow: "hidden", position: "relative" }}>
        {/* Fade edges */}
        {[{side:"left",dir:"right"},{side:"right",dir:"left"}].map(({side,dir}) => (
          <div key={side} aria-hidden="true" style={{
            position: "absolute", [side]: 0, top: 0, bottom: 0, width: 140,
            background: `linear-gradient(to ${dir}, var(--bg-secondary), transparent)`,
            zIndex: 2, pointerEvents: "none",
          }} />
        ))}

        <div style={{ display: "flex", gap: 72, animation: "marquee 26s linear infinite", whiteSpace: "nowrap" }}>
          {[...logos, ...logos].map((name, i) => (
            <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
              <div style={{
                width: 26, height: 26,
                background: "var(--surface-teal)",
                borderRadius: 6, flexShrink: 0,
                border: "1px solid var(--border-subtle)",
              }} aria-hidden="true" />
              <span style={{
                fontFamily: "var(--font-heading)", fontWeight: 700,
                fontSize: "0.88rem", color: "var(--text-muted)",
                letterSpacing: "-0.02em",
              }}>
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes marquee { from { transform: none; } to { transform: none; } }
        }
      `}</style>
    </section>
  );
}
