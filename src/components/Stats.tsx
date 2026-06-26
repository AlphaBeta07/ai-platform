import { useEffect, useRef, useState } from "react";

interface StatItemProps {
  label: string;
  endValue: number;
  suffix?: string;
  isDecimal?: boolean;
  staticText?: string;
}

function StatItem({ label, endValue, suffix = "", isDecimal = false, staticText }: StatItemProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (staticText) return;

    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds animation
    let rafId: number;
    let observer: IntersectionObserver;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function: easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = easeProgress * endValue;
      
      setValue(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(endValue);
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          rafId = requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, [endValue, staticText]);

  const displayValue = staticText 
    ? staticText 
    : isDecimal 
      ? value.toFixed(2)
      : Math.floor(value).toLocaleString();

  return (
    <div ref={ref} className="stat-item reveal" style={{ textAlign: "center" }}>
      <div 
        style={{ 
          fontFamily: "var(--font-heading)", 
          fontSize: "clamp(2.5rem, 4vw, 3.5rem)", 
          fontWeight: 800, 
          color: "var(--accent-gold)", 
          marginBottom: "8px",
          lineHeight: 1.1 
        }}
      >
        {displayValue}{suffix}
      </div>
      <div 
        style={{ 
          fontSize: "1.05rem", 
          fontWeight: 500, 
          color: "var(--text-secondary)",
          letterSpacing: "0.02em"
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section 
      aria-label="Platform statistics" 
      style={{ 
        padding: "80px 0", 
        background: "var(--color-black)", 
        borderBottom: "1px solid var(--border-subtle)",
        borderTop: "1px solid var(--border-subtle)"
      }}
    >
      <div className="section-container">
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
            gap: "40px",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <StatItem endValue={100000} suffix="+" label="Active Users" />
          <StatItem endValue={99.99} suffix="%" isDecimal={true} label="Uptime" />
          <StatItem endValue={50} suffix="+" label="Countries" />
          <StatItem endValue={0} staticText="24/7" label="Expert Support" />
        </div>
      </div>
    </section>
  );
}
