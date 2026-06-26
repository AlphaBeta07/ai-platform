import { useState, useEffect, useCallback } from "react";
import logoSrc from "@assets/cube-16-solid_1782468812134.svg";
import searchSrc from "@assets/search_1782468812136.svg";
import chevronDownSrc from "@assets/chevron-down_1782468812132.svg";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <header
      role="banner"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 200ms ease-out, border-color 200ms ease-out",
        background: scrolled ? "rgba(23,43,54,0.94)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(217,232,226,0.08)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
      }}
    >
      <nav
        className="section-container"
        style={{ display: "flex", alignItems: "center", height: 64, gap: 32 }}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="/"
          style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}
          aria-label="Datrix Home"
        >
          <span
            style={{
              width: 32, height: 32,
              background: "var(--gradient-accent)",
              borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <img src={logoSrc} alt="" width={16} height={16} style={{ filter: "brightness(0)", opacity: 0.85 }} />
          </span>
          <span style={{
            fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1rem",
            color: "var(--text-primary)", letterSpacing: "-0.03em",
          }}>
            Datrix
          </span>
        </a>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }} aria-label="Site sections">
          {[["Features", "#features"], ["Pricing", "#pricing"], ["Integrations", "#integrations"], ["Docs", "#docs"]].map(([label, href]) => (
            <a
              key={label}
              href={href}
              style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                padding: "6px 14px",
                color: "var(--text-secondary)", fontSize: "0.875rem", fontWeight: 500,
                textDecoration: "none", borderRadius: "var(--radius-sm)",
                transition: "color 150ms ease-out, background 150ms ease-out",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "var(--text-primary)";
                el.style.background = "rgba(217,232,226,0.06)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.color = "var(--text-secondary)";
                el.style.background = "transparent";
              }}
            >
              {label}
              {label === "Features" && (
                <img src={chevronDownSrc} alt="" width={12} height={12}
                  style={{ opacity: 0.45, filter: "invert(1)" }} />
              )}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginLeft: "auto" }}>
          <button
            aria-label="Search"
            style={{
              background: "none", border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-sm)", padding: "6px 10px",
              cursor: "pointer", display: "flex", alignItems: "center",
              color: "var(--text-secondary)",
              transition: "border-color 150ms ease-out",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-default)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)"; }}
          >
            <img src={searchSrc} alt="" width={13} height={13} style={{ opacity: 0.4, filter: "invert(1)" }} />
          </button>

          <a
            href="#login"
            style={{
              color: "var(--text-secondary)", fontSize: "0.875rem", fontWeight: 500,
              textDecoration: "none", padding: "6px 14px",
              transition: "color 150ms ease-out",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--accent-gold)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; }}
          >
            Sign in
          </a>

          <a href="#pricing" className="btn-primary" style={{ padding: "8px 18px", fontSize: "0.85rem" }}>
            Get started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(v => !v)}
          className="mobile-menu-btn"
          style={{
            display: "none", background: "none",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-sm)", padding: "7px 8px", cursor: "pointer",
          }}
        >
          <span style={{ display: "block", width: 20, height: 2, background: "var(--text-primary)", marginBottom: 4, transition: "transform 200ms ease-out", transform: menuOpen ? "rotate(45deg) translate(4px,4px)" : "" }} />
          <span style={{ display: "block", width: 20, height: 2, background: "var(--text-primary)", marginBottom: 4, transition: "opacity 200ms ease-out", opacity: menuOpen ? 0 : 1 }} />
          <span style={{ display: "block", width: 20, height: 2, background: "var(--text-primary)", transition: "transform 200ms ease-out", transform: menuOpen ? "rotate(-45deg) translate(4px,-4px)" : "" }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-label="Mobile navigation"
          style={{
            display: "flex", flexDirection: "column", padding: "16px 24px 24px", gap: 4,
            background: "rgba(23,43,54,0.98)",
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          {[["Features","#features"],["Pricing","#pricing"],["Integrations","#integrations"],["Docs","#docs"],["Sign in","#login"]].map(([label,href]) => (
            <a
              key={label} href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "var(--text-secondary)", fontSize: "0.95rem", fontWeight: 500,
                textDecoration: "none", padding: "12px 8px",
                borderBottom: "1px solid var(--border-subtle)",
                transition: "color 150ms ease-out",
              }}
            >{label}</a>
          ))}
          <a href="#pricing" className="btn-primary" style={{ marginTop: 12, justifyContent: "center" }} onClick={() => setMenuOpen(false)}>
            Get started free
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          header nav > nav, header nav > div { display: none !important; }
          .mobile-menu-btn { display: flex !important; flex-direction: column; }
        }
      `}</style>
    </header>
  );
}
