"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/lib/portfolio-data";
import { ContactAndFooter } from "./ContactAndFooter";
import { CoverageAndKinetic } from "./CoverageAndKinetic";
import { HeroAndBento } from "./HeroAndBento";
import { Navigation } from "./Navigation";
import { ProjectsSection } from "./ProjectsSection";
import { ReelAndScope } from "./ReelAndScope";
import { ViewportTunnel } from "./ViewportTunnel";

export function SightlessPortfolio() {
  const [activeId, setActiveId] = useState<string>("work");
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );

    reveals.forEach((el) => revealObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" },
    );

    NAV_ITEMS.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) sectionObserver.observe(section);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <div className="app-shell">
      <Navigation activeId={activeId} progress={progress} />
      <main id="main" className="page-content">
        <HeroAndBento />
        <ViewportTunnel />
        <ProjectsSection />
        <CoverageAndKinetic />
        <ReelAndScope />
        <ContactAndFooter />
      </main>
    </div>
  );
}
