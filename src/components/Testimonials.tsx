import { useState, useEffect, useRef, useCallback } from "react";
import chevronLeftSrc  from "@assets/chevron-left_1782468812132.svg";
import chevronRightSrc from "@assets/chevron-right_1782468812133.svg";

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Datrix cut our pipeline build time from 3 weeks to 2 days. Our data engineering team now ships 10× more features each sprint.",
    name: "Sarah Chen", title: "VP of Data Engineering", company: "Meridian Finance",
    avatar: "SC", avatarColor: "var(--accent-gold)",
  },
  {
    id: 2,
    quote: "The state isolation in the pricing component alone sold us — we'd spent months fighting re-render bugs. Datrix's architecture just makes sense.",
    name: "James Okafor", title: "Staff Engineer", company: "Logica Systems",
    avatar: "JO", avatarColor: "var(--accent-saffron)",
  },
  {
    id: 3,
    quote: "We process 40M events daily through Datrix with 99.97% uptime. The ML model integration is best-in-class — nothing else comes close.",
    name: "Priya Ramanathan", title: "Head of ML Platform", company: "Axiom Analytics",
    avatar: "PR", avatarColor: "var(--surface-teal)",
  },
  {
    id: 4,
    quote: "Onboarded our entire stack in 48 hours. The connector library is phenomenal and the no-code builder means analysts can ship their own pipelines.",
    name: "Marcus Wolff", title: "CTO", company: "Frontier Labs",
    avatar: "MW", avatarColor: "#2D6A70",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  const next = useCallback(() => setActive(i => (i + 1) % TESTIMONIALS.length), []);
  const prev = useCallback(() => setActive(i => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), []);

  const resetTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 5000);
  }, [next]);

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [next]);

  const handleNext = useCallback(() => { next(); resetTimer(); }, [next, resetTimer]);
  const handlePrev = useCallback(() => { prev(); resetTimer(); }, [prev, resetTimer]);

  const t = TESTIMONIALS[active];

  return (
    <section aria-labelledby="testimonials-heading" style={{ padding: "100px 0" }}>
      <div className="section-container">
        <div style={{ marginBottom: 60, textAlign: "center" }} className="reveal">
          <div className="section-label" style={{ margin: "0 auto 20px" }}>Social Proof</div>
          <h2 id="testimonials-heading" className="section-title" style={{ textAlign: "center" }}>
            Trusted by engineering teams worldwide
          </h2>
        </div>

        {/* Stats bar */}
        <div className="reveal" style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1, marginBottom: 80,
          background: "var(--border-subtle)",
          borderRadius: "var(--radius-lg)", overflow: "hidden",
        }}>
          {[
            { value: "12,000+", label: "Teams automated" },
            { value: "2.1B+",   label: "Events processed daily" },
            { value: "99.97%",  label: "Uptime SLA" },
            { value: "< 50ms",  label: "Median latency" },
          ].map(s => (
            <div key={s.label} style={{
              background: "var(--bg-card)", padding: "32px 24px", textAlign: "center",
            }}>
              <p style={{
                fontFamily: "var(--font-heading)", fontWeight: 800,
                fontSize: "clamp(1.4rem, 2.5vw, 2.1rem)",
                color: "var(--accent-gold)", marginBottom: 6, letterSpacing: "-0.03em",
              }}>{s.value}</p>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Carousel */}
        <div style={{ position: "relative", maxWidth: 760, margin: "0 auto" }}>
          <div
            role="region"
            aria-live="polite"
            aria-label="Customer testimonials"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-xl)", padding: "48px",
              textAlign: "center", minHeight: 260, position: "relative", overflow: "hidden",
            }}
          >
            {/* Decorative gold line top */}
            <div aria-hidden="true" style={{
              position: "absolute", top: 0, left: "15%", right: "15%", height: 2,
              background: "var(--gradient-accent)", borderRadius: "0 0 4px 4px",
            }} />

            <div aria-hidden="true" style={{
              fontFamily: "Georgia, serif", fontSize: "4rem", lineHeight: 0.8,
              color: "rgba(255,200,1,0.12)", marginBottom: 12, userSelect: "none",
            }}>"</div>

            <blockquote
              key={t.id}
              style={{
                fontSize: "1.05rem", lineHeight: 1.75,
                color: "var(--text-primary)", marginBottom: 32, fontStyle: "italic",
                animation: "testimonialIn 300ms ease-out both",
              }}
            >
              {t.quote}
            </blockquote>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: t.avatarColor,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.8rem",
                color: "#172B36", flexShrink: 0,
              }} aria-hidden="true">{t.avatar}</div>
              <div style={{ textAlign: "left" }}>
                <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--text-primary)" }}>{t.name}</p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.title} · {t.company}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 24 }}>
            {[{ fn: handlePrev, src: chevronLeftSrc, label: "Previous", dir: -2 },].map(({ fn, src, label, dir }) => (
              <button
                key={label}
                aria-label={`${label} testimonial`}
                onClick={fn}
                style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-default)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", transition: "border-color 150ms ease-out, transform 150ms ease-out",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--accent-gold)";
                  el.style.transform = `translateX(${dir}px)`;
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border-default)";
                  el.style.transform = "translateX(0)";
                }}
              >
                <img src={src} alt="" width={14} height={14} style={{ filter: "invert(1)", opacity: 0.6 }} />
              </button>
            ))}

            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => { setActive(i); resetTimer(); }}
                style={{
                  width: i === active ? 24 : 8, height: 8, borderRadius: 4,
                  background: i === active ? "var(--accent-gold)" : "var(--border-default)",
                  border: "none", cursor: "pointer", padding: 0,
                  transition: "width 200ms ease-out, background 200ms ease-out",
                }}
              />
            ))}

            <button
              aria-label="Next testimonial"
              onClick={handleNext}
              style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "var(--bg-card)",
                border: "1px solid var(--border-default)",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", transition: "border-color 150ms ease-out, transform 150ms ease-out",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--accent-gold)";
                el.style.transform = "translateX(2px)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "var(--border-default)";
                el.style.transform = "translateX(0)";
              }}
            >
              <img src={chevronRightSrc} alt="" width={14} height={14} style={{ filter: "invert(1)", opacity: 0.6 }} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes testimonialIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 640px) {
          [aria-label="Customer testimonials"] { padding: 28px 20px !important; }
        }
        @media (max-width: 768px) {
          [aria-labelledby="testimonials-heading"] [style*="repeat(4, 1fr)"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          [aria-labelledby="testimonials-heading"] [style*="repeat(4, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
