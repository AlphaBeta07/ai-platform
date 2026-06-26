import { useState, useEffect, useCallback } from "react";
import chevronUpSolidSrc from "@assets/chevron-up-solid_1782468812133.svg";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  const handleScroll = useCallback(() => {
    setVisible(window.scrollY > 400);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollUp = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <button
      aria-label="Scroll to top"
      onClick={scrollUp}
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        width: 44,
        height: 44,
        borderRadius: "50%",
        background: "var(--gradient-accent)",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 90,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.8)",
        transition: "opacity 200ms ease-out, transform 200ms ease-out",
        pointerEvents: visible ? "auto" : "none",
        boxShadow: "0 4px 16px rgba(255,200,1,0.3)",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px) scale(1.05)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(255,200,1,0.45)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.transform = visible ? "translateY(0) scale(1)" : "translateY(16px) scale(0.8)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(255,200,1,0.3)";
      }}
    >
      <img
        src={chevronUpSolidSrc}
        alt=""
        width={16}
        height={16}
        style={{ filter: "brightness(0)", opacity: 0.85 }}
      />
    </button>
  );
}
