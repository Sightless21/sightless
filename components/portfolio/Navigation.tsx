"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS, PROFILE } from "@/lib/portfolio-data";
import { ArrowDiag, CloseGlyph, MenuGlyph, SightlessMark } from "./P5Icons";

export function Navigation({
  activeId,
  progress,
}: {
  activeId: string;
  progress: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      {/* Desktop fixed left rail — inspired by the 8B template rail */}
      <aside className="side-rail" aria-label="Primary rail navigation">
        <a href="#opening" className="rail-brand">
          <SightlessMark size={28} />
          <span className="rail-brand__word">{PROFILE.codename}</span>
          <span className="rail-brand__sub">BLUE ED.</span>
        </a>

        <nav className="rail-tiles" aria-label="Sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rail-tile ${item.tileClass} ${activeId === item.id ? "is-active" : ""}`}
            >
              <span className="rail-tile__top">
                <span>{item.num}</span>
                <ArrowDiag size={13} />
              </span>
              <span className="rail-tile__label">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="rail-cta">
          <div className="rail-progress" aria-hidden="true">
            <span style={{ ["--progress" as string]: progress }} />
          </div>
          <a href="#contact" className="p5-btn p5-btn--sky p5-btn--sm p5-btn--full">
            <span className="p5-btn__in">
              Hire
              <ArrowDiag size={13} />
            </span>
          </a>
          <div className="rail-status">
            <span className="rail-status__dot" />
            Q1 Open
          </div>
        </div>
      </aside>

      {/* Mobile / tablet sticky Liquid Glass top bar */}
      <header className="topbar">
        <a href="#opening" className="brand-chip">
          <span className="brand-chip__mark">
            <SightlessMark size={20} />
          </span>
          <span>{PROFILE.codename}</span>
        </a>

        <div className="topbar__actions">
          <a href="#contact" className="p5-btn p5-btn--sky p5-btn--sm">
            <span className="p5-btn__in">Ping</span>
          </a>
          <button
            type="button"
            className="icon-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-sheet"
            onClick={() => setMenuOpen(true)}
          >
            <MenuGlyph />
          </button>
        </div>

        <div
          className="topbar__progress"
          aria-hidden="true"
          style={{ ["--progress" as string]: progress }}
        />
      </header>

      {/* Full-screen diagonal menu sheet */}
      {menuOpen ? (
        <div
          id="mobile-sheet"
          className="menu-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="menu-sheet__head">
            <a href="#opening" className="brand-chip" onClick={() => setMenuOpen(false)}>
              <span className="brand-chip__mark">
                <SightlessMark size={20} />
              </span>
              <span>{PROFILE.codename}</span>
            </a>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <CloseGlyph />
            </button>
          </div>

          <div className="menu-sheet__grid">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="menu-sheet__tile"
                style={{ background: item.sheetBg, color: item.sheetFg }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="menu-sheet__num" style={{ display: "flex", justifyContent: "space-between" }}>
                  {item.num}
                  <ArrowDiag size={18} />
                </span>
                <span className="menu-sheet__label">{item.label}</span>
              </a>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
            <span className="mono-kicker">{PROFILE.mockRealName}</span>
            <span className="mono-kicker">{PROFILE.email}</span>
          </div>
        </div>
      ) : null}
    </>
  );
}
