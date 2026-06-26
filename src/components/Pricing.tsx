/**
 * Feature 1: Matrix-Driven Pricing & Performance-Isolated Currency Switcher
 *
 * - Prices derived from multi-dimensional matrix (base × regional tariff × billing)
 * - Currency/billing changes fire `pricing:update` DOM event → only price spans update
 * - React.memo on every card — zero surrounding re-renders
 */
import { useState, useCallback, useRef, useEffect, memo } from "react";
import {
  TIERS, CURRENCY_SYMBOL, computePrice,
  type Currency, type BillingCycle, type Tier,
} from "@/data/pricing";
import chevronDownSrc from "@assets/chevron-down_1782468812132.svg";
import linkSrc        from "@assets/link-solid_1782468812135.svg";

// ─── Price display — DOM-only updates via window event ─────────────────────
const PriceDisplay = memo(function PriceDisplay({
  tier, currencyRef, cycleRef,
}: {
  tier: Tier;
  currencyRef: React.RefObject<Currency>;
  cycleRef: React.RefObject<BillingCycle>;
}) {
  const priceRef  = useRef<HTMLSpanElement>(null);
  const symbolRef = useRef<HTMLSpanElement>(null);
  const cycleRef2 = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    function update() {
      const currency = currencyRef.current!;
      const cycle    = cycleRef.current!;
      if (priceRef.current)  priceRef.current.textContent  = computePrice(tier, currency, cycle);
      if (symbolRef.current) symbolRef.current.textContent = CURRENCY_SYMBOL[currency];
      if (cycleRef2.current) cycleRef2.current.textContent = cycle === "annual" ? "/ mo, billed annually" : "/ month";
    }
    window.addEventListener("pricing:update", update);
    update();
    return () => window.removeEventListener("pricing:update", update);
  }, [tier, currencyRef, cycleRef]);

  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 2, lineHeight: 1 }}>
        <span ref={symbolRef} style={{
          fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.1rem",
          color: "var(--text-muted)", alignSelf: "flex-start", marginTop: 8,
        }} />
        <span ref={priceRef} style={{
          fontFamily: "var(--font-heading)", fontWeight: 800, fontSize: "2.6rem",
          color: "var(--text-primary)", letterSpacing: "-0.04em",
        }} />
      </div>
      <span ref={cycleRef2} style={{
        fontSize: "0.76rem", color: "var(--text-muted)",
        fontFamily: "var(--font-heading)",
      }} />
    </div>
  );
});

// ─── Pricing card — memoized ────────────────────────────────────────────────
const PricingCard = memo(function PricingCard({
  tier, currencyRef, cycleRef,
}: {
  tier: typeof TIERS[0];
  currencyRef: React.RefObject<Currency>;
  cycleRef: React.RefObject<BillingCycle>;
}) {
  return (
    <article
      aria-labelledby={`plan-${tier.name}`}
      style={{
        background: tier.highlighted
          ? "linear-gradient(160deg, var(--bg-card-hover) 0%, var(--surface-teal-dim) 100%)"
          : "var(--bg-card)",
        border: tier.highlighted
          ? "1px solid rgba(255,200,1,0.3)"
          : "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)", padding: "28px",
        position: "relative",
        boxShadow: tier.highlighted
          ? "0 0 60px rgba(255,200,1,0.08), inset 0 1px 0 rgba(255,255,255,0.04)"
          : "none",
        display: "flex", flexDirection: "column",
      }}
    >
      {tier.highlighted && (
        <div aria-label="Most popular" style={{
          position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
          background: "var(--gradient-accent)",
          borderRadius: 100, padding: "3px 14px",
          fontSize: "0.68rem", fontFamily: "var(--font-heading)", fontWeight: 700,
          color: "#172B36", letterSpacing: "0.06em", whiteSpace: "nowrap",
        }}>
          MOST POPULAR
        </div>
      )}

      <h3 id={`plan-${tier.name}`} style={{
        fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem",
        marginBottom: 6,
        color: tier.highlighted ? "var(--accent-gold)" : "var(--text-primary)",
      }}>
        {tier.name}
      </h3>

      <p style={{
        fontSize: "0.825rem", color: "var(--text-secondary)", lineHeight: 1.6,
        marginBottom: 20, minHeight: 48,
      }}>
        {tier.description}
      </p>

      <PriceDisplay tier={tier.name} currencyRef={currencyRef} cycleRef={cycleRef} />

      <a
        href="#signup"
        className={tier.highlighted ? "btn-primary" : "btn-secondary"}
        style={{ justifyContent: "center", marginBottom: 24, marginTop: 20 }}
      >
        {tier.cta}
        <img src={linkSrc} alt="" width={12} height={12}
          style={{ filter: tier.highlighted ? "brightness(0)" : "invert(1)", opacity: tier.highlighted ? 0.7 : 0.5 }}
        />
      </a>

      <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 20, flex: 1 }}>
        <p style={{
          fontSize: "0.7rem", fontFamily: "var(--font-heading)", color: "var(--text-muted)",
          marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600,
        }}>
          What's included
        </p>
        <ul role="list" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
          {tier.features.map(f => (
            <li key={f} style={{
              display: "flex", alignItems: "flex-start", gap: 8,
              fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.5,
            }}>
              <span aria-hidden="true" style={{ color: "var(--accent-gold)", fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
});

// ─── Currency dropdown ───────────────────────────────────────────────────────
function CurrencyDropdown({
  currencyRef, onSelect,
}: { currencyRef: React.MutableRefObject<Currency>; onSelect: (c: Currency) => void }) {
  const [open, setOpen] = useState(false);
  const [display, setDisplay] = useState<Currency>("INR");
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update() { setDisplay(currencyRef.current); }
    window.addEventListener("pricing:update", update);
    return () => window.removeEventListener("pricing:update", update);
  }, [currencyRef]);

  useEffect(() => {
    if (!open) return;
    function close(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const symbols: Record<Currency, string> = { USD: "$", INR: "₹", EUR: "€" };

  return (
    <div ref={wrapRef} style={{ position: "relative" }}>
      <button
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Currency: ${display}`}
        onClick={() => setOpen(v => !v)}
        style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "8px 14px",
          background: "var(--bg-card)",
          border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-md)",
          color: "var(--text-primary)",
          fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "0.85rem",
          cursor: "pointer", transition: "border-color 150ms ease-out",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--accent-gold)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-default)"; }}
      >
        <span style={{ color: "var(--accent-gold)", fontSize: "0.8rem" }}>{symbols[display]}</span>
        {display}
        <img src={chevronDownSrc} alt="" width={12} height={12}
          style={{
            filter: "invert(1)", opacity: 0.4,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 150ms ease-out",
          }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select currency"
          style={{
            position: "absolute", top: "calc(100% + 6px)", left: 0,
            background: "var(--bg-card)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-md)", overflow: "hidden", minWidth: 120,
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            animation: "dropdownIn 150ms ease-out both", zIndex: 10,
          }}
        >
          {(["USD","INR","EUR"] as Currency[]).map(c => (
            <div
              key={c} role="option" aria-selected={c === display} tabIndex={0}
              onClick={() => { onSelect(c); setDisplay(c); setOpen(false); }}
              onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { onSelect(c); setDisplay(c); setOpen(false); } }}
              style={{
                padding: "10px 14px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8,
                fontSize: "0.85rem", fontFamily: "var(--font-heading)",
                fontWeight: c === display ? 700 : 400,
                color: c === display ? "var(--accent-gold)" : "var(--text-secondary)",
                background: c === display ? "rgba(255,200,1,0.08)" : "transparent",
                transition: "background 150ms ease-out",
              }}
              onMouseEnter={e => { if (c !== display) (e.currentTarget as HTMLElement).style.background = "rgba(217,232,226,0.04)"; }}
              onMouseLeave={e => { if (c !== display) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              <span style={{ color: "var(--accent-saffron)" }}>{symbols[c]}</span>
              {c}
            </div>
          ))}
        </div>
      )}
      <style>{`
        @keyframes dropdownIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// ─── Billing toggle ──────────────────────────────────────────────────────────
function BillingToggle({
  cycleRef, onToggle,
}: { cycleRef: React.MutableRefObject<BillingCycle>; onToggle: (c: BillingCycle) => void }) {
  const [display, setDisplay] = useState<BillingCycle>("monthly");

  useEffect(() => {
    function update() { setDisplay(cycleRef.current); }
    window.addEventListener("pricing:update", update);
    return () => window.removeEventListener("pricing:update", update);
  }, [cycleRef]);

  const toggle = useCallback(() => {
    const next: BillingCycle = display === "monthly" ? "annual" : "monthly";
    onToggle(next);
    setDisplay(next);
  }, [display, onToggle]);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }} role="group" aria-label="Billing cycle">
      <span style={{
        fontSize: "0.875rem", fontWeight: 500,
        color: display === "monthly" ? "var(--text-primary)" : "var(--text-muted)",
        transition: "color 150ms ease-out",
      }}>Monthly</span>

      <button
        role="switch" aria-checked={display === "annual"}
        aria-label="Toggle annual billing"
        onClick={toggle}
        style={{
          width: 44, height: 24, borderRadius: 12, border: "none",
          background: display === "annual" ? "var(--accent-gold)" : "var(--border-default)",
          cursor: "pointer", position: "relative",
          transition: "background 200ms ease-out",
          flexShrink: 0,
        }}
      >
        <div style={{
          position: "absolute", top: 3,
          left: display === "annual" ? 23 : 3,
          width: 18, height: 18, borderRadius: "50%",
          background: display === "annual" ? "#172B36" : "var(--text-secondary)",
          transition: "left 200ms ease-out",
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }} />
      </button>

      <span style={{
        fontSize: "0.875rem", fontWeight: 500,
        color: display === "annual" ? "var(--text-primary)" : "var(--text-muted)",
        display: "flex", alignItems: "center", gap: 6,
        transition: "color 150ms ease-out",
      }}>
        Annual
        <span style={{
          fontSize: "0.7rem", fontFamily: "var(--font-heading)", fontWeight: 700,
          padding: "2px 8px",
          background: display === "annual" ? "rgba(255,200,1,0.15)" : "rgba(217,232,226,0.05)",
          color: display === "annual" ? "var(--accent-gold)" : "var(--text-muted)",
          borderRadius: 100,
          transition: "background 200ms ease-out, color 200ms ease-out",
        }}>
          Save 20%
        </span>
      </span>
    </div>
  );
}

// ─── Main Pricing section ────────────────────────────────────────────────────
export default function Pricing() {
  const currencyRef = useRef<Currency>("INR");
  const cycleRef    = useRef<BillingCycle>("monthly");

  const dispatchUpdate = useCallback(() => {
    window.dispatchEvent(new Event("pricing:update"));
  }, []);

  const handleCurrencySelect = useCallback((c: Currency) => {
    currencyRef.current = c;
    dispatchUpdate();
  }, [dispatchUpdate]);

  const handleCycleToggle = useCallback((cycle: BillingCycle) => {
    cycleRef.current = cycle;
    dispatchUpdate();
  }, [dispatchUpdate]);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      style={{ padding: "100px 0", background: "var(--bg-secondary)", position: "relative" }}
    >
      <div aria-hidden="true" style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: "linear-gradient(to right, transparent, var(--border-default), transparent)",
      }} />

      <div className="section-container">
        <div style={{ marginBottom: 48 }} className="reveal">
          <div className="section-label">Pricing</div>
          <h2 id="pricing-heading" className="section-title">Transparent, scalable pricing</h2>
          <p className="section-subtitle">
            Start free, scale as you grow. No surprise bills, no vendor lock-in.
          </p>
        </div>

        {/* Controls */}
        <div className="reveal" style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 40, flexWrap: "wrap" }}>
          <BillingToggle cycleRef={cycleRef} onToggle={handleCycleToggle} />
          <div style={{ width: 1, height: 24, background: "var(--border-subtle)" }} />
          <CurrencyDropdown currencyRef={currencyRef} onSelect={handleCurrencySelect} />
        </div>

        {/* Pricing cards grid */}
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {TIERS.map(tier => (
            <PricingCard key={tier.name} tier={tier} currencyRef={currencyRef} cycleRef={cycleRef} />
          ))}
        </div>

        <p className="reveal" style={{ textAlign: "center", marginTop: 40, fontSize: "0.84rem", color: "var(--text-muted)" }}>
          All plans include a 14-day free trial. No credit card required.{" "}
          <a href="#contact" style={{ color: "var(--accent-gold)", textDecoration: "none" }}>Contact sales</a>{" "}
          for custom enterprise agreements.
        </p>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #pricing [style*="repeat(4, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #pricing [style*="repeat(4, 1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
