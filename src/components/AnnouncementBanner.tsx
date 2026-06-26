import { useState } from "react";
import arrowSrc  from "@assets/arrow-trending-up_1782468812131.svg";
import xMarkSrc  from "@assets/x-mark_1782468812136.svg";

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="banner"
      aria-label="Product announcement"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        background: "var(--gradient-accent)",
        padding: "9px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        animation: "slideDown 300ms ease-out both",
      }}
    >
      <img src={arrowSrc} alt="" width={13} height={13} style={{ filter: "brightness(0)", opacity: 0.7, flexShrink: 0 }} />
      <p style={{
        fontSize: "0.82rem",
        fontWeight: 600,
        color: "#172B36",
        textAlign: "center",
        flex: 1,
        fontFamily: "var(--font-body)",
      }}>
        🚀 Datrix v3.0 is live — new 3D data modeling, 200+ connectors, and sub-50ms latency.{" "}
        <a
          href="#features"
          onClick={() => setDismissed(true)}
          style={{
            color: "#172B36",
            textDecoration: "underline",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          See what's new →
        </a>
      </p>

      <button
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "2px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          borderRadius: 4,
          opacity: 0.7,
          transition: "opacity 150ms ease-out",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "0.7"; }}
      >
        <img src={xMarkSrc} alt="" width={16} height={16} style={{ filter: "brightness(0)" }} />
      </button>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-100%); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
