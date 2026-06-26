/**
 * Feature 2: Bento-to-Accordion with Context Lock
 * - Desktop (> 900px): Bento Grid
 * - Mobile (≤ 900px): Custom Accordion
 * - Single activeIndex transfers automatically on breakpoint cross
 * - Zero external libraries — all native CSS transitions
 */
import { useState, useEffect, useCallback } from "react";
import { FEATURES } from "@/data/features";
import chartPieSrc    from "@assets/chart-pie_1782468812131.svg";
import arrowTrendSrc  from "@assets/arrow-trending-up_1782468812131.svg";
import arrowPathSrc   from "@assets/arrow-path_1782468812130.svg";
import linkSrc        from "@assets/link_1782468812135.svg";
import cogSrc         from "@assets/cog-8-tooth_1782468812134.svg";
import cubeSrc        from "@assets/cube-16-solid_1782468812134.svg";
import chevronUpSrc   from "@assets/chevron-up_1782468812133.svg";

const ICON_MAP: Record<string, string> = {
  "chart-pie":        chartPieSrc,
  "arrow-trending-up":arrowTrendSrc,
  "arrow-path":       arrowPathSrc,
  "link":             linkSrc,
  "cog-8-tooth":      cogSrc,
  "cube-16":          cubeSrc,
};

const MOBILE_BP = 900;

const GRID_AREAS: Record<number, React.CSSProperties> = {
  1: { gridColumn: "1 / 3", gridRow: "1 / 2" },
  2: { gridColumn: "3 / 4", gridRow: "1 / 2" },
  3: { gridColumn: "1 / 2", gridRow: "2 / 3" },
  4: { gridColumn: "2 / 3", gridRow: "2 / 3" },
  5: { gridColumn: "3 / 4", gridRow: "2 / 3" },
  6: { gridColumn: "1 / 4", gridRow: "3 / 4" },
};

function BentoCard({
  feature, isActive, onActivate, style,
}: { feature: typeof FEATURES[0]; isActive: boolean; onActivate: () => void; style?: React.CSSProperties }) {
  const iconSrc = ICON_MAP[feature.icon] || chartPieSrc;
  return (
    <article
      data-bento-index={feature.id}
      onMouseEnter={onActivate}
      aria-label={feature.title}
      style={{
        ...style,
        background: isActive ? "var(--bg-card-hover)" : "var(--bg-card)",
        border: `1px solid ${isActive ? "rgba(255,200,1,0.3)" : "var(--border-subtle)"}`,
        borderRadius: "var(--radius-lg)", padding: "28px",
        cursor: "default", position: "relative", overflow: "hidden",
        transition: "background 200ms ease-out, border-color 200ms ease-out, box-shadow 200ms ease-out, transform 200ms ease-out",
        boxShadow: isActive ? "0 8px 32px rgba(255,200,1,0.08), inset 0 1px 0 rgba(255,255,255,0.04)" : "none",
        transform: isActive ? "translateY(-2px)" : "translateY(0)",
      }}
    >
      {isActive && (
        <div aria-hidden="true" style={{
          position: "absolute", top: -40, right: -40,
          width: 160, height: 160,
          background: "radial-gradient(circle, rgba(255,200,1,0.1) 0%, transparent 70%)",
          borderRadius: "50%", pointerEvents: "none",
        }} />
      )}

      <div style={{
        width: 40, height: 40,
        background: isActive ? "rgba(255,200,1,0.12)" : "rgba(217,232,226,0.05)",
        borderRadius: "var(--radius-md)",
        display: "flex", alignItems: "center", justifyContent: "center",
        marginBottom: 16,
        border: `1px solid ${isActive ? "rgba(255,200,1,0.22)" : "var(--border-subtle)"}`,
        transition: "background 200ms ease-out, border-color 200ms ease-out",
      }}>
        <img src={iconSrc} alt="" width={18} height={18}
          style={{
            filter: isActive ? "invert(80%) sepia(60%) saturate(400%) hue-rotate(5deg)" : "invert(1)",
            opacity: isActive ? 0.95 : 0.35,
            transition: "filter 200ms ease-out, opacity 200ms ease-out",
          }}
        />
      </div>

      <div style={{
        display: "inline-block", padding: "2px 8px",
        background: "rgba(255,200,1,0.08)",
        border: "1px solid rgba(255,200,1,0.16)",
        borderRadius: 100, fontSize: "0.68rem",
        fontFamily: "var(--font-heading)", color: "var(--accent-gold)",
        marginBottom: 10, fontWeight: 600, letterSpacing: "0.05em",
      }}>
        {feature.tag}
      </div>

      <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem", marginBottom: 10, color: "var(--text-primary)" }}>
        {feature.title}
      </h3>
      <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
        {feature.description}
      </p>
    </article>
  );
}

function AccordionItem({
  feature, isOpen, onToggle,
}: { feature: typeof FEATURES[0]; isOpen: boolean; onToggle: () => void }) {
  const iconSrc = ICON_MAP[feature.icon] || chartPieSrc;
  return (
    <div style={{
      borderBottom: "1px solid var(--border-subtle)",
      background: isOpen ? "rgba(255,200,1,0.03)" : "transparent",
      transition: "background 300ms ease-in-out",
    }}>
      <button
        aria-expanded={isOpen}
        aria-controls={`acc-content-${feature.id}`}
        id={`acc-header-${feature.id}`}
        onClick={onToggle}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          gap: 14, padding: "18px 20px",
          background: "none", border: "none", cursor: "pointer", textAlign: "left",
        }}
      >
        <div style={{
          width: 36, height: 36, flexShrink: 0,
          background: isOpen ? "rgba(255,200,1,0.12)" : "rgba(217,232,226,0.05)",
          borderRadius: "var(--radius-md)",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: `1px solid ${isOpen ? "rgba(255,200,1,0.22)" : "var(--border-subtle)"}`,
          transition: "background 200ms ease-out, border-color 200ms ease-out",
        }}>
          <img src={iconSrc} alt="" width={16} height={16}
            style={{
              filter: isOpen ? "invert(80%) sepia(60%) saturate(400%) hue-rotate(5deg)" : "invert(1)",
              opacity: isOpen ? 0.95 : 0.35,
              transition: "filter 200ms ease-out, opacity 200ms ease-out",
            }}
          />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{
            display: "inline-block", padding: "1px 7px",
            background: "rgba(255,200,1,0.08)",
            border: "1px solid rgba(255,200,1,0.14)",
            borderRadius: 100, fontSize: "0.65rem",
            fontFamily: "var(--font-heading)", color: "var(--accent-gold)",
            marginBottom: 4, fontWeight: 600, letterSpacing: "0.05em",
          }}>
            {feature.tag}
          </div>
          <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)" }}>
            {feature.title}
          </h3>
        </div>

        <img src={chevronUpSrc} alt="" width={16} height={16}
          style={{
            filter: "invert(1)", opacity: 0.4, flexShrink: 0,
            transform: isOpen ? "rotate(0deg)" : "rotate(180deg)",
            transition: "transform 300ms ease-in-out",
          }}
        />
      </button>

      <div
        id={`acc-content-${feature.id}`}
        role="region"
        aria-labelledby={`acc-header-${feature.id}`}
        style={{
          overflow: "hidden",
          maxHeight: isOpen ? "400px" : "0",
          transition: "max-height 350ms ease-in-out",
        }}
      >
        <p style={{
          padding: "0 20px 20px 70px",
          fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.7,
        }}>
          {feature.description}
        </p>
      </div>
    </div>
  );
}

export default function Features() {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [isMobile, setIsMobile] = useState(false);

  const checkMobile = useCallback(() => {
    setIsMobile(window.innerWidth <= MOBILE_BP);
    // activeIndex is preserved — context lock fulfilled automatically
  }, []);

  useEffect(() => {
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => window.removeEventListener("resize", checkMobile);
  }, [checkMobile]);

  const handleBentoActivate = useCallback((id: number) => setActiveIndex(id), []);
  const handleAccordionToggle = useCallback((id: number) => {
    setActiveIndex(prev => prev === id ? -1 : id);
  }, []);

  return (
    <section id="features" aria-labelledby="features-heading" style={{ padding: "100px 0" }}>
      <div className="section-container">
        <div style={{ marginBottom: 60 }} className="reveal">
          <div className="section-label">Features</div>
          <h2 id="features-heading" className="section-title">
            Everything your data team needs
          </h2>
          <p className="section-subtitle">
            Purpose-built for data engineers and ML teams shipping production pipelines
            — from ingestion to insight.
          </p>
        </div>

        {/* Desktop — Bento Grid */}
        {!isMobile && (
          <div
            role="list"
            aria-label="Feature grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gridTemplateRows: "auto auto auto",
              gap: 16,
            }}
          >
            {FEATURES.map(f => (
              <BentoCard
                key={f.id} feature={f}
                isActive={activeIndex === f.id}
                onActivate={() => handleBentoActivate(f.id)}
                style={GRID_AREAS[f.id]}
              />
            ))}
          </div>
        )}

        {/* Mobile — Custom Accordion */}
        {isMobile && (
          <div
            role="list"
            aria-label="Feature accordion"
            style={{
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
            }}
          >
            {FEATURES.map(f => (
              <AccordionItem
                key={f.id} feature={f}
                isOpen={activeIndex === f.id}
                onToggle={() => handleAccordionToggle(f.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
