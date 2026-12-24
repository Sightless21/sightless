"use client";

import { useState, type FormEvent } from "react";
import { PROFILE } from "@/lib/portfolio-data";
import { ArrowDiag, P5Star } from "./P5Icons";

export function ContactAndFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Full Product Build");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please fill in your name and email before dispatching the calling card.");
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <>
      <section id="contact" className="section-block">
        <div className="section-head reveal">
          <div>
            <span className="p5-tag p5-tag--sky">
              <P5Star size={12} />
              08 // Send A Calling Card
            </span>
            <h2 className="p5-h2">
              Start a <span className="accent-sky">mission</span> with {PROFILE.codename}.
            </h2>
          </div>
          <p className="p5-lead">
            Mock contact flow — submitting displays a local confirmation card without sending
            network requests.
          </p>
        </div>

        <div className="contact-grid">
          <div className="calling-card reveal">
            {sent ? (
              <div className="sent-card">
                <span className="p5-tag p5-tag--paper">DISPATCHED // MOCK</span>
                <h3 className="p5-h2" style={{ marginTop: 14 }}>
                  Calling card received.
                </h3>
                <p style={{ margin: "12px 0 20px", fontFamily: "var(--font-quote)" }}>
                  Thanks, <strong>{name}</strong>. Your inquiry about <strong>{topic}</strong> is
                  staged locally for demo purposes (reply email: {email}).
                </p>
                <button
                  type="button"
                  className="p5-btn p5-btn--paper"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                >
                  <span className="p5-btn__in">Send Another Card</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="field-grid">
                  <div className="field">
                    <label htmlFor="cf-name">Your Name</label>
                    <input
                      id="cf-name"
                      type="text"
                      placeholder="Alex Mercer (mock)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="cf-email">Email</label>
                    <input
                      id="cf-email"
                      type="email"
                      placeholder="you@example.mock"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="field" style={{ marginBottom: 14 }}>
                  <label htmlFor="cf-topic">Scope Type</label>
                  <select
                    id="cf-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option value="Sprint Prototype">Sprint Prototype</option>
                    <option value="Full Product Build">Full Product Build</option>
                    <option value="Design System + 3D">Design System + 3D</option>
                    <option value="General Collaboration">General Collaboration</option>
                  </select>
                </div>

                <div className="field" style={{ marginBottom: 18 }}>
                  <label htmlFor="cf-message">Mission Brief</label>
                  <textarea
                    id="cf-message"
                    rows={4}
                    placeholder="Tell me what you're building, rough timeline, and what makes it bold..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {error ? (
                  <p
                    role="alert"
                    style={{
                      margin: "0 0 14px",
                      padding: "10px 14px",
                      background: "var(--blue-deep)",
                      border: "1.5px solid var(--ice)",
                      color: "var(--white)",
                      fontSize: "0.9rem",
                    }}
                  >
                    {error}
                  </p>
                ) : null}

                <button type="submit" className="p5-btn p5-btn--sky p5-btn--full">
                  <span className="p5-btn__in">
                    Send Calling Card
                    <ArrowDiag size={16} />
                  </span>
                </button>
              </form>
            )}
          </div>

          <aside className="id-panel reveal" style={{ ["--d" as string]: "90ms" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span className="p5-tag">ID // MOCKUP</span>
                <span className="mono-kicker" style={{ color: "var(--blue)" }}>
                  {PROFILE.timezone}
                </span>
              </div>
              <h3 className="bento-title" style={{ fontSize: "1.9rem" }}>
                {PROFILE.codename}
              </h3>
              <p style={{ margin: "4px 0 14px", color: "#364566", fontWeight: 600 }}>
                {PROFILE.role}
              </p>

              <dl style={{ margin: 0 }}>
                <div className="id-row">
                  <dt>Real Name</dt>
                  <dd>{PROFILE.mockRealName}</dd>
                </div>
                <div className="id-row">
                  <dt>Base</dt>
                  <dd>{PROFILE.location}</dd>
                </div>
                <div className="id-row">
                  <dt>Email</dt>
                  <dd>{PROFILE.email}</dd>
                </div>
                <div className="id-row">
                  <dt>Phone</dt>
                  <dd>{PROFILE.phone}</dd>
                </div>
                <div className="id-row">
                  <dt>Status</dt>
                  <dd style={{ color: "var(--blue)" }}>{PROFILE.availability}</dd>
                </div>
              </dl>
            </div>

            <div>
              <span className="mono-kicker" style={{ display: "block", marginBottom: 10, color: "#364566" }}>
                Social Links (Mock)
              </span>
              <div className="social-grid">
                {PROFILE.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="social-btn"
                  >
                    <span>{social.label}</span>
                    <ArrowDiag size={14} />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Monumental footer echoing 8B's giant wordmark + floating colour cells */}
      <footer id="footer" className="site-footer">
        <div className="footer-cells" aria-hidden="true">
          <span className="footer-cell" style={{ top: "12%", right: "10%", width: 52, height: 52, background: "#23a8ff" }} />
          <span className="footer-cell" style={{ top: "30%", right: "18%", width: 34, height: 34, background: "#f2f4f8" }} />
          <span className="footer-cell" style={{ top: "18%", right: "26%", width: 24, height: 24, background: "#060913" }} />
          <span className="footer-cell" style={{ bottom: "34%", right: "6%", width: 42, height: 42, background: "#bcd6ff" }} />
          <span className="footer-cell" style={{ top: "10%", left: "44%", width: 28, height: 28, background: "#0b28a8" }} />
          <span className="footer-cell" style={{ top: "24%", left: "58%", width: 18, height: 18, background: "#fafcff" }} />
        </div>

        <p className="footer-wordmark">{PROFILE.codename}</p>

        <div className="footer-bar">
          <span>
            © 2026 {PROFILE.codename} · Mock real name &amp; portfolio data · Persona 5 Royal Blue UI
          </span>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#opening">Top</a>
            <a href="#craft">Craft</a>
            <a href="#work">Work</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
