"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import {
  P5RArrow,
  P5RBadge,
  P5RButton,
  P5RCard,
  P5RField,
  P5RInput,
  P5RLabel,
  P5RPageBanner,
  P5RPageBannerAccent,
  P5RPageBannerDescription,
  P5RPageBannerTitle,
  P5RSelect,
  P5RStar,
  P5RTextarea,
  p5rButtonVariants,
} from "@/components/p5r/ui";
import { PROFILE } from "@/lib/portfolio-data";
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
      <P5RPageBanner>
        <P5RBadge>
          <P5RStar size={11} />
          04 {"//"} CALLING CARD
        </P5RBadge>
        <P5RPageBannerTitle>
          Send A <P5RPageBannerAccent>Notice</P5RPageBannerAccent>
        </P5RPageBannerTitle>
        <P5RPageBannerDescription>
          Real name, email, phone number, and social links below are currently mock placeholders
          ready to swap with your real details.
        </P5RPageBannerDescription>
      </P5RPageBanner>

      <div className={styles.layout}>
        <motion.div
          initial={{ opacity: 0, x: -24, rotate: -1 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.42 }}
        >
          <P5RCard variant="paper">
            {sent ? (
              <div className={styles.sentBox}>
                <P5RBadge variant="paper">DISPATCHED {"//"} MOCK</P5RBadge>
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
                <P5RButton
                  variant="paper"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                >
                  Send Another
                </P5RButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: "grid", gap: 14 }}>
                <P5RField>
                  <P5RLabel htmlFor="cc-name">Your Name</P5RLabel>
                  <P5RInput
                    id="cc-name"
                    type="text"
                    placeholder="Alex (mock)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </P5RField>

                <P5RField>
                  <P5RLabel htmlFor="cc-email">Email</P5RLabel>
                  <P5RInput
                    id="cc-email"
                    type="email"
                    placeholder="you@example.mock"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </P5RField>

                <P5RField>
                  <P5RLabel htmlFor="cc-topic">Topic</P5RLabel>
                  <P5RSelect id="cc-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                    <option value="Collaboration">Collaboration</option>
                    <option value="Product / UI Build">Product / UI Build</option>
                    <option value="Blog / Book Chat">Blog / Book Chat</option>
                  </P5RSelect>
                </P5RField>

                <P5RField>
                  <P5RLabel htmlFor="cc-msg">Message</P5RLabel>
                  <P5RTextarea
                    id="cc-msg"
                    rows={4}
                    placeholder="Write your calling card message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </P5RField>

                {error ? (
                  <p className={styles.errorBox} role="alert">
                    {error}
                  </p>
                ) : null}

                <P5RButton type="submit" variant="blue" fullWidth>
                  Take Your Heart (Send Mock)
                  <P5RArrow size={17} />
                </P5RButton>
              </form>
            )}
          </P5RCard>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 24, rotate: 1 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.42, delay: 0.06 }}
        >
          <P5RCard variant="ink" style={{ height: "100%", justifyContent: "space-between" }}>
            <div>
              <P5RBadge>CONFIDANT ID {"//"} MOCK</P5RBadge>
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
                    className={p5rButtonVariants({ variant: "paper", size: "sm" })}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, transform: "skewX(12deg)" }}>
                      {social.label}
                      <P5RArrow size={14} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </P5RCard>
        </motion.aside>
      </div>
    </div>
  );
}
