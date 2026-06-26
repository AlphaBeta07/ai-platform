import logoSrc from "@assets/cube-16-solid_1782468812134.svg";

export default function Footer() {
  return (
    <footer role="contentinfo" style={{
      borderTop: "1px solid var(--border-subtle)",
      padding: "60px 0 40px",
      background: "var(--color-black)",
    }}>
      <div className="section-container">
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>

          {/* Brand */}
          <div>
            <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", marginBottom: 16 }} aria-label="Datrix Home">
              <span style={{
                width: 28, height: 28,
                background: "var(--gradient-accent)",
                borderRadius: 6,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <img src={logoSrc} alt="" width={14} height={14} style={{ filter: "brightness(0)", opacity: 0.8 }} />
              </span>
              <span style={{
                fontFamily: "var(--font-heading)", fontWeight: 700,
                fontSize: "0.95rem", color: "var(--text-primary)", letterSpacing: "-0.03em",
              }}>
                Datrix
              </span>
            </a>

            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.7, maxWidth: 280 }}>
              The AI-native data automation platform for engineering teams building
              production pipelines at scale.
            </p>

            <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
              {["SOC 2","GDPR","ISO 27001"].map(cert => (
                <span key={cert} style={{
                  padding: "3px 8px",
                  border: "1px solid rgba(255,200,1,0.2)",
                  borderRadius: 4, fontSize: "0.67rem",
                  fontFamily: "var(--font-heading)",
                  color: "var(--accent-gold)", fontWeight: 600, letterSpacing: "0.05em",
                }}>
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {[
            { heading: "Product",    links: ["Features","Pricing","Integrations","Changelog","Status"] },
            { heading: "Company",    links: ["About","Blog","Careers","Press","Contact"] },
            { heading: "Developers", links: ["Documentation","API Reference","SDKs","Community","Open Source"] },
          ].map(({ heading, links }) => (
            <nav key={heading} aria-label={heading}>
              <p style={{
                fontFamily: "var(--font-heading)", fontWeight: 700,
                fontSize: "0.75rem", color: "var(--text-secondary)",
                marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.08em",
              }}>
                {heading}
              </p>
              <ul role="list" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map(link => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g,"-")}`}
                      style={{
                        fontSize: "0.85rem", color: "var(--text-muted)",
                        textDecoration: "none", transition: "color 150ms ease-out",
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--accent-gold)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid var(--border-subtle)", paddingTop: 24,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 12,
        }}>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} Datrix Inc. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {["Privacy Policy","Terms of Service","Cookie Policy"].map(item => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g,"-")}`}
                style={{ fontSize: "0.8rem", color: "var(--text-muted)", textDecoration: "none", transition: "color 150ms ease-out" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "var(--accent-gold)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer .section-container > div:first-of-type {
            grid-template-columns: 1fr 1fr !important;
          }
          footer .section-container > div:first-of-type > div:first-child {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 480px) {
          footer .section-container > div:first-of-type {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
