import arrowSrc from "@assets/arrow-trending-up_1782468812131.svg";
import linkSrc   from "@assets/link_1782468812135.svg";

export default function CTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      style={{
        padding: "100px 0",
        background: "var(--color-white)",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Gold glow */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: 800, height: 400,
        background: "radial-gradient(ellipse, rgba(255,200,1,0.08) 0%, rgba(255,153,50,0.04) 40%, transparent 70%)",
        pointerEvents: "none",
      }} />
      {/* Top/bottom rule lines */}
      {[{top:0},{bottom:0}].map((pos, i) => (
        <div key={i} aria-hidden="true" style={{
          position: "absolute", left: 0, right: 0, height: 1,
          ...pos,
          background: "linear-gradient(to right, transparent, rgba(255,200,1,0.15), transparent)",
        }} />
      ))}

      <div className="section-container" style={{ position: "relative", textAlign: "center" }}>
        <div className="reveal">
          <div className="section-label" style={{ margin: "0 auto 24px" }}>
            Get Started Today
          </div>

          <h2 id="cta-heading" style={{
            fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 800,
            lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.03em",
            color: "var(--color-black)"
          }}>
            Ready to automate your{" "}
            <span className="gradient-text">data infrastructure?</span>
          </h2>

          <p style={{
            fontSize: "1.05rem", color: "var(--bg-primary)",
            maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7, fontWeight: 500
          }}>
            Join 12,000+ teams shipping smarter pipelines. Start with our free tier —
            no credit card, no commitment, no complexity.
          </p>

          <div style={{
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: 16, flexWrap: "wrap",
          }}>
            <a href="#signup" className="btn-primary" style={{ padding: "14px 32px", fontSize: "0.95rem" }}>
              Start building free
              <img src={arrowSrc} alt="" width={16} height={16} style={{ filter: "brightness(0)", opacity: 0.7 }} />
            </a>
            <a href="#demo" className="btn-secondary" style={{ padding: "13px 28px", fontSize: "0.95rem", color: "var(--color-black)", borderColor: "var(--color-black)" }}>
              <img src={linkSrc} alt="" width={14} height={14} style={{ opacity: 0.8, filter: "none" }} />
              Book a demo
            </a>
          </div>

          <p style={{ marginTop: 24, fontSize: "0.8rem", color: "var(--bg-card)" }}>
            Free tier includes 5 pipelines · 10,000 API calls/month · No credit card required
          </p>
        </div>
      </div>
    </section>
  );
}
