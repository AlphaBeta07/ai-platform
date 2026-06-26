import { useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import Stats from "@/components/Stats";

export default function LandingPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );

    const el = pageRef.current;
    if (!el) return;
    const elements = el.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Page loader — fades at 400ms, within 500ms TTI constraint */}
      <div className="page-loader" role="status" aria-label="Loading" aria-live="polite">
        <div className="loader-ring" aria-hidden="true" />
      </div>

      {/* Announcement banner — uses x-mark SVG for dismiss */}
      <AnnouncementBanner />

      <div ref={pageRef}>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Stats />
          <ClientLogos />
          <Features />
          <Pricing />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>

      {/* Scroll-to-top — uses chevron-up-solid SVG */}
      <ScrollToTop />
    </>
  );
}
