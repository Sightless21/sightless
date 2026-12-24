"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { PROFILE } from "@/lib/portfolio-data";
import { P5RArrow, P5RStar } from "../P5RShapes";
import ui from "../ui.module.css";
import styles from "./ContactView.module.css";

export function ContactView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Collaboration");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("Please enter both your name and email before sending the calling card.");
      return;
    }
    setError("");
    setSent(true);
  }

  return (
    <div>
      <section className={ui.pageBanner}>
        <span className={ui.badge}>
          <span>
            <P5RStar size={11} />
            04 {"//"} CALLING CARD
          </span>
        </span>
        <h1 className={ui.pageBannerTitle}>
          Send A <span className={ui.accent}>Notice</span>
        </h1>
        <p className={ui.pageBannerLead}>
          Real name, email, phone number, and social links below are currently mock placeholders
          ready to swap with your real details.
        </p>
      </section>

      <div className={styles.layout}>
        <motion.div
          className={ui.card}
          style={{
            ["--c-bg" as string]: "#f2f1e8",
            ["--c-fg" as string]: "#0a0c14",
            ["--c-border" as string]: "#0a0c14",
            ["--c-shadow" as string]: "#1d4fd8",
          }}
          initial={{ opacity: 0, x: -24, rotate: -1 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.42 }}
        >
          {sent ? (
            <div className={styles.sentBox}>
              <span className={ui.badge} style={{ ["--b-bg" as string]: "#f2f1e8", ["--b-fg" as string]: "#0a0c14" }}>
                <span>DISPATCHED {"//"} MOCK</span>
              </span>
              <h2
                style={{
                  margin: "14px 0 10px",
                  fontFamily: "var(--font-display)",
                  fontSize: "2.4rem",
                  lineHeight: 0.9,
                  textTransform: "uppercase",
                }}
              >
                Calling Card Sent!
              </h2>
              <p style={{ margin: "0 0 20px", fontFamily: "var(--font-quote)" }}>
                Received mock dispatch from <strong>{name}</strong> regarding <strong>{topic}</strong>.
                No external email was sent.
              </p>
              <button
                type="button"
                className={`${ui.btn} ${ui.btnPaper}`}
                onClick={() => {
                  setSent(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
              >
                <span>Send Another</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.field}>
                <label htmlFor="cc-name">Your Name</label>
                <input
                  id="cc-name"
                  type="text"
                  placeholder="Alex (mock)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="cc-email">Email</label>
                <input
                  id="cc-email"
                  type="email"
                  placeholder="you@example.mock"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="cc-topic">Topic</label>
                <select id="cc-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option value="Collaboration">Collaboration</option>
                  <option value="Product / UI Build">Product / UI Build</option>
                  <option value="Blog / Book Chat">Blog / Book Chat</option>
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor="cc-msg">Message</label>
                <textarea
                  id="cc-msg"
                  rows={4}
                  placeholder="Write your calling card message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error ? (
                <p className={styles.errorBox} role="alert">
                  {error}
                </p>
              ) : null}

              <button type="submit" className={`${ui.btn} ${ui.btnBlue}`} style={{ width: "100%" }}>
                <span>
                  Take Your Heart (Send Mock)
                  <P5RArrow size={17} />
                </span>
              </button>
            </form>
          )}
        </motion.div>

        <motion.aside
          className={ui.card}
          style={{
            ["--c-bg" as string]: "#0a0c14",
            ["--c-fg" as string]: "#f2f1e8",
            ["--c-border" as string]: "#f2f1e8",
            ["--c-shadow" as string]: "#1d4fd8",
            justifyContent: "space-between",
          }}
          initial={{ opacity: 0, x: 24, rotate: 1 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.42, delay: 0.06 }}
        >
          <div>
            <span className={ui.badge}>
              <span>CONFIDANT ID {"//"} MOCK</span>
            </span>
            <h2
              style={{
                margin: "14px 0 4px",
                fontFamily: "var(--font-display)",
                fontSize: "2.4rem",
                lineHeight: 0.9,
              }}
            >
              {PROFILE.codename}
            </h2>
            <p style={{ margin: "0 0 18px", color: "#dbe6ff", fontFamily: "var(--font-mono)", fontSize: "0.82rem" }}>
              {PROFILE.role}
            </p>

            <dl className={styles.idList}>
              {[
                ["REAL NAME", PROFILE.mockRealName],
                ["BASE", PROFILE.location],
                ["EMAIL", PROFILE.email],
                ["PHONE", PROFILE.phone],
                ["STATUS", PROFILE.availability],
              ].map(([k, v]) => (
                <div key={k} className={styles.idRow}>
                  <dt style={{ fontFamily: "var(--font-hatty)", color: "#dbe6ff" }}>{k}</dt>
                  <dd style={{ margin: 0, fontWeight: 700, textAlign: "right" }}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-hatty)", fontSize: "0.74rem", color: "#dbe6ff", marginBottom: 10 }}>
              SOCIAL LINKS (MOCK)
            </div>
            <div className={styles.socialGrid}>
              {PROFILE.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${ui.btn} ${ui.btnPaper} ${ui.btnSm}`}
                >
                  <span>
                    {social.label}
                    <P5RArrow size={14} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
