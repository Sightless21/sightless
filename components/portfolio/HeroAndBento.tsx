import { BENTO_INCLUDED, CRAFT_LANES, PROFILE, TICKER_ITEMS } from "@/lib/portfolio-data";
import { ArrowDiag, P5Star, SparkBurst } from "./P5Icons";

const LETTERS = [
  { ch: "S", cls: "ransom-ch--paper", r: "-3deg", y: "0px" },
  { ch: "I", cls: "ransom-ch--blue", r: "2deg", y: "-4px" },
  { ch: "G", cls: "ransom-ch--ink", r: "-2deg", y: "3px" },
  { ch: "H", cls: "ransom-ch--sky", r: "3deg", y: "-2px" },
  { ch: "T", cls: "ransom-ch--paper", r: "-1.5deg", y: "2px" },
  { ch: "L", cls: "ransom-ch--blue", r: "2.5deg", y: "-5px" },
  { ch: "E", cls: "ransom-ch--ink", r: "-2.5deg", y: "1px" },
  { ch: "S", cls: "ransom-ch--sky", r: "1.5deg", y: "-3px" },
  { ch: "S", cls: "ransom-ch--paper", r: "-2deg", y: "2px" },
];

export function HeroAndBento() {
  return (
    <>
      <section id="opening" className="section-block">
        <div className="hero-panel">
          <div className="hero-grid">
            <div>
              <div className="hero-meta">
                <span className="hero-date">
                  <P5Star size={12} />
                  {PROFILE.updated}
                </span>
                <span className="mono-kicker">
                  {PROFILE.arcana} · {PROFILE.rank}
                </span>
              </div>

              <h1 className="ransom-word" aria-label={PROFILE.codename}>
                {LETTERS.map((l, idx) => (
                  <span
                    key={`${l.ch}-${idx}`}
                    className={`ransom-ch ${l.cls}`}
                    style={{
                      ["--r" as string]: l.r,
                      ["--y" as string]: l.y,
                    }}
                    aria-hidden="true"
                  >
                    {l.ch}
                  </span>
                ))}
              </h1>

              <p className="hero-subline">
                Five lanes from <span>idea</span> to <span>shipped UI.</span>
              </p>
            </div>

            <div className="hero-side">
              <div className="hero-card">
                <SparkBurst size={84} className="hero-spark" />
                <p>{PROFILE.tagline}</p>
                <div className="hero-actions">
                  <a href="#work" className="p5-btn">
                    <span className="p5-btn__in">
                      View Missions
                      <ArrowDiag size={15} />
                    </span>
                  </a>
                  <a href="#contact" className="p5-btn p5-btn--ghost">
                    <span className="p5-btn__in">Send Calling Card</span>
                  </a>
                </div>
              </div>
              <span className="mono-kicker" style={{ color: "var(--steel)" }}>
                Identity, projects &amp; social links below are placeholders (mock)
              </span>
            </div>
          </div>

          {/* 5 colour-coded lane rows inspired by 8B driving school template */}
          <ol className="lanes-list" aria-label="Five craft lanes">
            {CRAFT_LANES.map((lane) => (
              <li
                key={lane.num}
                className="lane-row reveal"
                style={{
                  ["--lane-bg" as string]: lane.bg,
                  ["--lane-fg" as string]: lane.fg,
                  ["--lane-border" as string]: lane.border ?? "transparent",
                  ["--d" as string]: `${Number(lane.num) * 65}ms`,
                }}
              >
                <span className="lane-row__num">{lane.num}</span>
                <div className="lane-row__body">
                  <strong className="lane-row__title">{lane.title}</strong>
                  <span className="lane-row__desc">{lane.desc}</span>
                </div>
                <span className="lane-row__time">{lane.time}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Angled Persona 5 marquee ticker */}
        <div className="p5-ticker" aria-hidden="true">
          <div className="p5-ticker__track">
            {[0, 1].map((dup) => (
              <div key={dup} className="p5-ticker__group">
                {TICKER_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} style={{ display: "inline-flex", alignItems: "center", gap: 20 }}>
                    {item}
                    <P5Star size={14} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento section echoing 8B's "One price. Everything in the car." */}
      <section id="craft" className="section-block">
        <div className="section-head reveal">
          <div>
            <span className="p5-tag p5-tag--sky">
              <P5Star size={12} />
              01 // All-Inclusive Craft
            </span>
            <h2 className="p5-h2">
              One builder. <span className="accent-sky">Everything</span> in the stack.
            </h2>
          </div>
          <p className="p5-lead">
            Adapted from the 8B bento layout: bold color-blocked tiles, zero bloat, and clear
            hierarchy re-skinned in Royal Blue Phantom Thieves style.
          </p>
        </div>

        <div className="bento-grid">
          <div className="bento-tile bento-tile--hero reveal" style={{ ["--d" as string]: "40ms" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="p5-tag p5-tag--paper">Portfolio Stats (Mock)</span>
              <P5Star size={26} />
            </div>
            <div>
              <div className="bento-figure">{BENTO_INCLUDED.mainFigure}</div>
              <h3 className="bento-title" style={{ marginTop: 10 }}>
                {BENTO_INCLUDED.mainLabel}
              </h3>
            </div>
            <p style={{ margin: 0, maxWidth: "42ch", opacity: 0.92 }}>
              {BENTO_INCLUDED.mainNote}
            </p>
          </div>

          <div className="bento-tile bento-tile--paper reveal" style={{ ["--d" as string]: "90ms" }}>
            <h3 className="bento-title">Engineering</h3>
            <ul className="bento-list">
              {BENTO_INCLUDED.engineering.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bento-tile bento-tile--ice reveal" style={{ ["--d" as string]: "130ms" }}>
            <span className="mono-kicker" style={{ color: "#060913" }}>
              Real Name (Mock)
            </span>
            <div>
              <h3 className="bento-title">{PROFILE.mockRealName}</h3>
              <p style={{ margin: "6px 0 0", fontSize: "0.9rem", opacity: 0.85 }}>
                {PROFILE.role}
              </p>
            </div>
            <span className="mono-kicker" style={{ color: "#0b28a8" }}>
              {PROFILE.location}
            </span>
          </div>

          <div className="bento-tile bento-tile--dark reveal" style={{ ["--d" as string]: "170ms" }}>
            <h3 className="bento-title" style={{ color: "var(--blue-sky)" }}>
              Visual Direction
            </h3>
            <ul className="bento-list">
              {BENTO_INCLUDED.visuals.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="bento-tile bento-tile--sky reveal" style={{ ["--d" as string]: "210ms" }}>
            <span className="mono-kicker" style={{ color: "#060913" }}>
              Capacity
            </span>
            <div>
              <div className="bento-figure">{BENTO_INCLUDED.availabilityHours}</div>
              <p style={{ margin: "8px 0 0", fontSize: "0.88rem", fontWeight: 600 }}>
                {BENTO_INCLUDED.availabilityNote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
