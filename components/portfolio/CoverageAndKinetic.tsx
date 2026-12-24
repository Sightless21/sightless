"use client";

import { useState } from "react";
import {
  JARGON_PAIRS,
  KINETIC_PANELS,
  STACK_DISTRICTS,
  ZONE_META,
  type ZoneId,
} from "@/lib/portfolio-data";
import { P5Star } from "./P5Icons";

export function CoverageAndKinetic() {
  const [activeZone, setActiveZone] = useState<ZoneId | "all">("all");

  return (
    <>
      {/* 24-cell district board echoing 8B template's pick-up zones */}
      <section id="stack" className="section-block">
        <div className="areas-grid">
          <div className="areas-card reveal">
            <div>
              <span className="p5-tag p5-tag--paper">
                <P5Star size={12} />
                04 // Coverage Map
              </span>
              <h2 className="p5-h2" style={{ marginTop: 14 }}>
                24 skills across 3 cores.
              </h2>
              <p style={{ margin: "14px 0 0", opacity: 0.92, lineHeight: 1.6 }}>
                Filter the 24-cell grid below to inspect Frontend, Systems &amp; Data, and
                Visual &amp; 3D capabilities (mock portfolio matrix).
              </p>
            </div>

            <div className="zone-legend" role="group" aria-label="Filter stack zone">
              <button
                type="button"
                className={`zone-btn ${activeZone === "all" ? "is-active" : ""}`}
                onClick={() => setActiveZone("all")}
              >
                <span className="zone-swatch" style={{ ["--z-color" as string]: "#f2f4f8" }} />
                All Zones (24)
              </button>
              {(Object.keys(ZONE_META) as ZoneId[]).map((zone) => (
                <button
                  key={zone}
                  type="button"
                  className={`zone-btn ${activeZone === zone ? "is-active" : ""}`}
                  onClick={() => setActiveZone(zone)}
                >
                  <span
                    className="zone-swatch"
                    style={{ ["--z-color" as string]: ZONE_META[zone].swatch }}
                  />
                  <span>{ZONE_META[zone].label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="district-board reveal" style={{ ["--d" as string]: "90ms" }}>
            {STACK_DISTRICTS.map((cell) => {
              const meta = ZONE_META[cell.zone];
              const dimmed = activeZone !== "all" && activeZone !== cell.zone;
              return (
                <div
                  key={cell.code}
                  className={`district-cell ${dimmed ? "is-dim" : ""} ${cell.core ? "is-core" : ""}`}
                  style={{
                    ["--cell-bg" as string]: meta.bg,
                    ["--cell-fg" as string]: meta.fg,
                  }}
                >
                  <span className="district-cell__idx">{cell.code}</span>
                  <span className="district-cell__name">{cell.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3-panel kinetic reveal echoing 8B's "Nervous? / Good. / Let's go." */}
      <section className="section-block">
        <div className="kinetic-stack">
          {KINETIC_PANELS.map((panel, idx) => (
            <article
              key={panel.num}
              className={`kinetic-panel ${panel.cls} reveal`}
              style={{ ["--d" as string]: `${idx * 80}ms` }}
            >
              <span className="mono-kicker" style={{ color: "inherit", opacity: 0.8 }}>
                {panel.num} {"//"} ATTITUDE
              </span>
              <h2 className="kinetic-word">{panel.word}</h2>
              <p className="kinetic-note">{panel.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Jargon translation table echoing 8B's "We speak human." */}
      <section className="section-block">
        <div className="section-head reveal">
          <div>
            <span className="p5-tag p5-tag--ink">
              <P5Star size={12} />
              05 // Zero Buzzwords
            </span>
            <h2 className="p5-h2">
              We speak <span className="accent">human.</span>
            </h2>
          </div>
          <p className="p5-lead">
            Every cliché slashed cleanly in Royal Blue — replaced with what actually matters
            when shipping real products.
          </p>
        </div>

        <div className="jargon-table">
          {JARGON_PAIRS.map((row, idx) => (
            <div
              key={row.old}
              className="jargon-row reveal"
              style={{ ["--d" as string]: `${idx * 50}ms` }}
            >
              <span className="jargon-old">{row.old}</span>
              <span className="jargon-arrow" aria-hidden="true">
                -&gt;
              </span>
              <span className="jargon-plain">{row.plain}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
