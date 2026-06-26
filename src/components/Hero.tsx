import { useEffect, useRef, useState } from "react";
import arrowSrc from "@assets/arrow-trending-up_1782468812131.svg";
import linkSrc from "@assets/link_1782468812135.svg";

export default function Hero() {
  const orbRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let raf: number;
    const onMouseMove = (e: MouseEvent) => {
      if (orbRef.current) {
        const x = (e.clientX / window.innerWidth - 0.5) * 40;
        const y = (e.clientY / window.innerHeight - 0.5) * 40;
        orbRef.current.style.transform = `translate(calc(-50% + ${x}px), ${y}px)`;
      }
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const rx = ((e.clientX - cx) / rect.width) * 6;
        const ry = -((e.clientY - cy) / rect.height) * 6;
        raf = requestAnimationFrame(() => {
          if (cardRef.current) {
            cardRef.current.style.transform = `perspective(1200px) rotateX(${ry}deg) rotateY(${rx}deg)`;
          }
        });
      }
    };
    const onMouseLeave = () => {
      if (cardRef.current) cardRef.current.style.transform = "perspective(1200px) rotateX(0) rotateY(0)";
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      aria-label="Hero"
      style={{
        position: "relative", minHeight: "100vh",
        display: "flex", alignItems: "center",
        overflow: "hidden",
        background: "var(--gradient-hero)",
        paddingTop: 100, paddingBottom: 80,
      }}
    >
      <div className="grid-bg" aria-hidden="true" />

      {/* Gold glow orb — parallax tracked */}
      <div
        aria-hidden="true"
        ref={orbRef}
        style={{
          position: "absolute", top: "15%", left: "50%",
          transform: "translate(-50%, 0)",
          width: 700, height: 500,
          background: "radial-gradient(ellipse, rgba(255,200,1,0.12) 0%, rgba(255,153,50,0.06) 45%, transparent 70%)",
          filter: "blur(2px)",
          transition: "transform 350ms ease-out",
          pointerEvents: "none",
        }}
      />
      {/* Bottom-right cool teal glow */}
      <div aria-hidden="true" style={{
        position: "absolute", bottom: "5%", right: "8%",
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(17,76,90,0.5) 0%, transparent 70%)",
        filter: "blur(40px)", borderRadius: "50%", pointerEvents: "none",
      }} />

      <div className="section-container" style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>

          {/* Left — copy */}
          <div>
            <div
              className="section-label"
              style={{
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(12px)",
                transition: "opacity 400ms ease-out, transform 400ms ease-out",
              }}
            >
              <img src={arrowSrc} alt="" width={12} height={12}
                style={{ filter: "brightness(0) saturate(1)", opacity: 0.9 }} />
              Next-gen AI Automation
            </div>

            <h1
              style={{
                fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 800,
                lineHeight: 1.08, marginBottom: 24, letterSpacing: "-0.03em",
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 400ms ease-out 100ms, transform 400ms ease-out 100ms",
              }}
            >
              Automate Intelligence.{" "}
              <span className="gradient-text">Ship Faster.</span>
            </h1>

            <p
              style={{
                fontSize: "1.1rem", color: "var(--text-secondary)",
                lineHeight: 1.75, maxWidth: 480, marginBottom: 40,
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 400ms ease-out 200ms, transform 400ms ease-out 200ms",
              }}
            >
              Datrix transforms how enterprise teams build data pipelines — turning
              weeks of integration work into hours with AI-native automation that learns
              your infrastructure.
            </p>

            <div
              style={{
                display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(16px)",
                transition: "opacity 400ms ease-out 300ms, transform 400ms ease-out 300ms",
              }}
            >
              <a href="#pricing" className="btn-primary" style={{ fontSize: "0.95rem", padding: "13px 28px" }}>
                Start building free
                <img src={arrowSrc} alt="" width={14} height={14} style={{ filter: "brightness(0)", opacity: 0.75 }} />
              </a>
              <a href="#features" className="btn-secondary" style={{ fontSize: "0.95rem", padding: "12px 28px" }}>
                <img src={linkSrc} alt="" width={14} height={14} style={{ opacity: 0.4, filter: "invert(1)" }} />
                View demo
              </a>
            </div>

            {/* Social proof */}
            <div
              style={{
                marginTop: 48, display: "flex", alignItems: "center",
                gap: 24, flexWrap: "wrap",
                opacity: loaded ? 1 : 0,
                transition: "opacity 400ms ease-out 400ms",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex" }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: "var(--accent-gold)", fontSize: "0.9rem", marginRight: -2 }}>★</span>
                  ))}
                </div>
                <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>4.9 / 5 on G2</span>
              </div>
              <div style={{ width: 1, height: 16, background: "var(--border-subtle)" }} />
              <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                <strong style={{ color: "var(--text-primary)" }}>12,000+</strong> teams automated
              </span>
              <div style={{ width: 1, height: 16, background: "var(--border-subtle)" }} />
              <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>SOC 2 Type II Certified</span>
            </div>
          </div>

          {/* Right — animated dashboard card */}
          <div
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 400ms ease-out 200ms, transform 400ms ease-out 200ms",
            }}
          >
            <div
              ref={cardRef}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-xl)", padding: 24,
                boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,200,1,0.04)",
                transition: "transform 200ms ease-out",
                willChange: "transform",
              }}
            >
              {/* Card header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: 2, fontFamily: "var(--font-heading)", letterSpacing: "0.08em" }}>LIVE PIPELINE</p>
                  <p style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.95rem", color: "var(--text-primary)" }}>Revenue Analytics v2</p>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {["#FF5F56","#FFBD2E","#27C93F"].map(c => (
                    <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
                {[
                  { label: "Processed", value: "2.4M", change: "+12%" },
                  { label: "Accuracy",  value: "99.7%", change: "+0.3%" },
                  { label: "Latency",   value: "42ms",  change: "-18%" },
                ].map(m => (
                  <div key={m.label} style={{
                    background: "var(--surface-teal-dim)",
                    borderRadius: "var(--radius-md)", padding: "12px 14px",
                    border: "1px solid rgba(217,232,226,0.06)",
                  }}>
                    <p style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: 4, fontFamily: "var(--font-heading)", letterSpacing: "0.06em" }}>{m.label}</p>
                    <p style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", marginBottom: 2 }}>{m.value}</p>
                    <p style={{ fontSize: "0.7rem", color: "#4ADE80" }}>{m.change}</p>
                  </div>
                ))}
              </div>

              {/* Chart bars */}
              <div style={{
                display: "flex", alignItems: "flex-end", gap: 5,
                height: 80, padding: "12px 14px",
                background: "var(--surface-teal-dim)",
                borderRadius: "var(--radius-md)",
                border: "1px solid rgba(217,232,226,0.06)",
                marginBottom: 16,
              }}>
                {[40,65,45,80,55,90,70,85,60,95,75,88].map((h, i) => (
                  <div key={i} style={{
                    flex: 1, height: `${h}%`,
                    background: i >= 10
                      ? "var(--gradient-accent)"
                      : "rgba(255,200,1,0.22)",
                    borderRadius: "3px 3px 0 0",
                    animation: `barGrow 600ms ease-out ${200 + i * 40}ms both`,
                  }} />
                ))}
              </div>

              {/* Pipeline nodes */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {["Ingest","Transform","Enrich","ML Model","Output"].map((step, i, arr) => (
                  <div key={step} style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
                    <div style={{
                      flex: 1,
                      background: i === 0 ? "var(--accent-gold)"
                        : i === 1 ? "var(--accent-saffron)"
                        : i === 2 ? "var(--surface-teal)"
                        : i === 3 ? "rgba(255,200,1,0.15)"
                        : "rgba(217,232,226,0.06)",
                      borderRadius: 4, padding: "5px 6px",
                      fontSize: "0.62rem", fontFamily: "var(--font-heading)",
                      color: i <= 1 ? "#172B36" : "var(--text-secondary)",
                      textAlign: "center", fontWeight: 700,
                      border: i >= 3 ? "1px solid var(--border-subtle)" : "none",
                      animation: `nodeAppear 300ms ease-out ${300 + i * 100}ms both`,
                    }}>
                      {step}
                    </div>
                    {i < arr.length - 1 && (
                      <div style={{ width: 6, height: 1, background: "var(--border-default)", flexShrink: 0 }} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes barGrow {
          from { transform: scaleY(0); transform-origin: bottom; opacity: 0; }
          to   { transform: scaleY(1); transform-origin: bottom; opacity: 1; }
        }
        @keyframes nodeAppear {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @media (max-width: 900px) {
          section[aria-label="Hero"] > .section-container > div {
            grid-template-columns: 1fr !important;
          }
          section[aria-label="Hero"] > .section-container > div > div:last-child {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
