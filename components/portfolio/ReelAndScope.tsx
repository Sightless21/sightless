import { MOCK_QUOTES, REEL_ITEMS, SCOPE_TIERS } from "@/lib/portfolio-data";
import { ArrowDiag, P5Star } from "./P5Icons";

export function ReelAndScope() {
  return (
    <>
      {/* Looping reel + quotes echoing 8B's "Passed. Recently." */}
      <section className="section-block">
        <div className="section-head reveal">
          <div>
            <span className="p5-tag">
              <P5Star size={12} />
              06 // Shipped Log (Mock)
            </span>
            <h2 className="p5-h2">
              Shipped. <span className="accent-sky">Recently.</span>
            </h2>
          </div>
          <p className="p5-lead">Hover or focus any card in the archive strip to pause the reel.</p>
        </div>

        <div className="reel-viewport">
          <div className="reel-track">
            {[0, 1].map((dup) =>
              REEL_ITEMS.map((item) => (
                <article
                  key={`${dup}-${item.id}`}
                  className="reel-card"
                  tabIndex={dup === 0 ? 0 : -1}
                  aria-hidden={dup === 1}
                  style={{
                    ["--reel-bg" as string]: item.bg,
                    ["--reel-fg" as string]: item.fg,
                  }}
                >
                  <div className="reel-card__meta">
                    <span>{item.id}</span>
                    <span>MOCK</span>
                  </div>
                  <h3 className="reel-card__title">{item.title}</h3>
                  <p className="reel-card__result">{item.result}</p>
                </article>
              )),
            )}
          </div>
        </div>

        <div className="quotes-grid">
          {MOCK_QUOTES.map((q, idx) => (
            <blockquote
              key={q.author}
              className="quote-card reveal"
              style={{
                margin: 0,
                ["--q-bg" as string]: q.bg,
                ["--q-fg" as string]: q.fg,
                ["--d" as string]: `${idx * 70}ms`,
              }}
            >
              <p>{q.quote}</p>
              <footer>{q.author}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 3 engagement cards with hour squares echoing 8B's "Prices" */}
      <section className="section-block">
        <div className="section-head reveal">
          <div>
            <span className="p5-tag p5-tag--paper">
              <P5Star size={12} />
              07 // Engagement Scopes (Mock)
            </span>
            <h2 className="p5-h2">
              Pay for the <span className="accent">craft</span>, nothing else.
            </h2>
          </div>
          <p className="p5-lead">
            Placeholder rates and sprint blocks demonstrating the signature square-meter cards
            from the 8B template.
          </p>
        </div>

        <div className="scope-grid">
          {SCOPE_TIERS.map((tier, idx) => (
            <article
              key={tier.name}
              className="scope-card reveal"
              style={{
                ["--sc-bg" as string]: tier.bg,
                ["--sc-fg" as string]: tier.fg,
                ["--sc-border" as string]: tier.border,
                ["--d" as string]: `${idx * 80}ms`,
              }}
            >
              <div>
                <span className="mono-kicker" style={{ color: "inherit", opacity: 0.78 }}>
                  {tier.unit}
                </span>
                <h3 className="bento-title" style={{ marginTop: 10 }}>
                  {tier.name}
                </h3>
                <div className="scope-price" style={{ marginTop: 14 }}>
                  {tier.price}
                </div>
                <p style={{ margin: "12px 0 0", opacity: 0.9, lineHeight: 1.55 }}>{tier.desc}</p>
              </div>

              <div>
                <div className="hour-squares" aria-label={`${tier.hours} filled blocks out of ${tier.totalSquares}`}>
                  {Array.from({ length: tier.totalSquares }).map((_, sqIdx) => (
                    <span
                      key={sqIdx}
                      className={`hour-sq ${sqIdx >= tier.hours ? "hour-sq--empty" : ""}`}
                    />
                  ))}
                </div>
                <div style={{ marginTop: 18 }}>
                  <a href="#contact" className={`p5-btn ${tier.btnClass} p5-btn--full`}>
                    <span className="p5-btn__in">
                      Request Scope
                      <ArrowDiag size={15} />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
