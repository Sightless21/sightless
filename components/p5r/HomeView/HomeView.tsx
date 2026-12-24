"use client";

import { motion } from "motion/react";
import type { BlogPostMeta } from "@/lib/blog";
import type { BookItem } from "@/lib/books";
import { PROFILE, PROJECTS } from "@/lib/portfolio-data";
import { P5RSlam } from "../P5RMotionPrimitives";
import { P5RArrow, P5RStar, P5RStarburst } from "../P5RShapes";
import { P5RLink } from "../P5RTransition/P5RTransition";
import ui from "../ui.module.css";
import styles from "./HomeView.module.css";

const TITLE_LETTERS = [
  { ch: "S", cls: styles.tilePaper, r: -4 },
  { ch: "I", cls: styles.tileBlue, r: 3 },
  { ch: "G", cls: styles.tileBlack, r: -2 },
  { ch: "H", cls: styles.tilePaper, r: 4 },
  { ch: "T", cls: styles.tileBlue, r: -3 },
  { ch: "L", cls: styles.tileBlack, r: 2 },
  { ch: "E", cls: styles.tilePaper, r: -3 },
  { ch: "S", cls: styles.tileBlue, r: 3 },
  { ch: "S", cls: styles.tileBlack, r: -2 },
];

const COMMAND_MENU = [
  { num: "01", title: "MISSIONS", sub: "Work & Case Files", href: "/work", stamp: "MISSIONS", stampSub: "SELECT TARGET" },
  { num: "02", title: "DEV BLOG", sub: "Programming Notes (MD)", href: "/blog", stamp: "DEV BLOG", stampSub: "FIELD DISPATCH" },
  { num: "03", title: "BOOKSHELF", sub: "Books I've Read", href: "/bookshelf", stamp: "BOOKSHELF", stampSub: "LIBRARY ARCHIVE" },
  { num: "04", title: "CALLING CARD", sub: "Contact & Socials", href: "/contact", stamp: "CALLING CARD", stampSub: "SEND NOTICE" },
];

const RIBBON_WORDS = [
  "PERSONA 5 ROYAL BLUE",
  "TAKE YOUR TIME",
  "PORTFOLIO // SIGHTLESS",
  "DEV BLOG IN MARKDOWN",
  "PERSONAL BOOKSHELF",
  "ZERO RED EDITION",
];

export function HomeView({
  latestPost,
  readingBooks,
  postCount,
  finishedBookCount,
}: {
  latestPost: BlogPostMeta | null;
  readingBooks: BookItem[];
  postCount: number;
  finishedBookCount: number;
}) {
  const spotlight = PROJECTS[0];

  return (
    <div>
      <section className={styles.heroGrid}>
        <div style={{ position: "relative" }}>
          <motion.div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: -70,
              left: -58,
              color: "#1d4fd8",
              opacity: 0.9,
              zIndex: 0,
              pointerEvents: "none",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            <P5RStarburst size={220} />
          </motion.div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.42 }}
              style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 18 }}
            >
              <span className={ui.badge} style={{ ["--b-bg" as string]: "#f2f1e8", ["--b-fg" as string]: "#0a0c14" }}>
                <span>
                  <P5RStar size={11} />
                  {PROFILE.arcana}
                </span>
              </span>
              <span className={ui.badge}>
                <span>
                  {PROFILE.rank} {"//"} MOCKUP
                </span>
              </span>
            </motion.div>

            <h1 className={styles.ransomLine} aria-label={PROFILE.codename}>
              {TITLE_LETTERS.map((item, idx) => (
                <motion.span
                  key={`${item.ch}-${idx}`}
                  className={`${styles.ransomTile} ${item.cls}`}
                  initial={{ opacity: 0, y: 48, rotate: item.r * 3, scale: 0.7 }}
                  animate={{ opacity: 1, y: idx % 2 === 0 ? 0 : -6, rotate: item.r, scale: 1 }}
                  transition={{
                    delay: 0.08 + idx * 0.045,
                    type: "spring",
                    stiffness: 320,
                    damping: 20,
                  }}
                  whileHover={{ y: -14, rotate: 0, scale: 1.12 }}
                  aria-hidden="true"
                >
                  {item.ch}
                </motion.span>
              ))}
            </h1>

            <div className={styles.dialogue}>
              <div className={styles.dialogueName}>
                <span>
                  {PROFILE.codename} {"//"} {PROFILE.mockRealName}
                </span>
              </div>
              <p>
                Welcome to the Hideout of <strong>{PROFILE.codename}</strong> — a bold{" "}
                <span style={{ color: "#dbe6ff", fontWeight: 800 }}>Persona 5 Royal (Blue Edition)</span>{" "}
                portfolio featuring shipped mockups, an owner-written <strong>Markdown Dev Blog</strong>,
                and a curated <strong>Bookshelf</strong> built for clean reading.
              </p>
            </div>
          </div>
        </div>

        <nav className={styles.cmdMenu} aria-label="Command menu">
          {COMMAND_MENU.map((cmd, idx) => (
            <motion.div
              key={cmd.href}
              initial={{ x: 80, opacity: 0, rotate: -4 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              transition={{ delay: 0.22 + idx * 0.08, duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
            >
              <P5RLink
                href={cmd.href}
                stampLabel={cmd.stamp}
                stampSub={cmd.stampSub}
                className={styles.cmdItem}
              >
                <div className={styles.cmdLeft}>
                  <span className={styles.cmdNum}>{cmd.num}</span>
                  <div>
                    <div className={styles.cmdTitle}>{cmd.title}</div>
                    <div className={styles.cmdSub}>{cmd.sub}</div>
                  </div>
                </div>
                <P5RArrow size={26} />
              </P5RLink>
            </motion.div>
          ))}
        </nav>
      </section>

      <div className={styles.ribbon} aria-hidden="true">
        <div className={styles.ribbonTrack}>
          {[0, 1].map((dup) => (
            <div key={dup} className={styles.ribbonGroup}>
              {RIBBON_WORDS.map((word) => (
                <span key={`${dup}-${word}`} style={{ display: "inline-flex", alignItems: "center", gap: 22 }}>
                  {word}
                  <P5RStar size={14} className="text-[#1d4fd8]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className={styles.teasers}>
        <P5RSlam delay={0.05} rotate={-2}>
          <article
            className={styles.teaserPanel}
            style={{
              ["--t-bg" as string]: "#f2f1e8",
              ["--t-fg" as string]: "#0a0c14",
              ["--t-shadow" as string]: "#1d4fd8",
              ["--t-rot" as string]: "-1.4deg",
            }}
          >
            <div>
              <span className={ui.badge}>
                <span>TOP MISSION {"//"} MOCK</span>
              </span>
              <h2
                style={{
                  margin: "16px 0 8px",
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  lineHeight: 0.92,
                  textTransform: "uppercase",
                }}
              >
                {spotlight.title}
              </h2>
              <p style={{ margin: 0, fontFamily: "var(--font-quote)", fontSize: "0.95rem" }}>
                {spotlight.summary}
              </p>
            </div>
            <P5RLink href="/work" stampLabel="MISSIONS" stampSub="SELECT TARGET" className={`${ui.btn} ${ui.btnBlue} ${ui.btnSm}`}>
              <span>
                Open Missions
                <P5RArrow size={15} />
              </span>
            </P5RLink>
          </article>
        </P5RSlam>

        <P5RSlam delay={0.14} rotate={2}>
          <article
            className={styles.teaserPanel}
            style={{
              ["--t-bg" as string]: "#1d4fd8",
              ["--t-fg" as string]: "#ffffff",
              ["--t-shadow" as string]: "#f2f1e8",
              ["--t-rot" as string]: "1.2deg",
            }}
          >
            <div>
              <span className={ui.badge} style={{ ["--b-bg" as string]: "#0a0c14", ["--b-fg" as string]: "#f2f1e8" }}>
                <span>
                  DEV BLOG {"//"} {postCount} POSTS
                </span>
              </span>
              <h2
                style={{
                  margin: "16px 0 8px",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.95rem",
                  lineHeight: 0.95,
                  textTransform: "uppercase",
                }}
              >
                {latestPost ? latestPost.title : "Write Your First Post"}
              </h2>
              <p style={{ margin: 0, fontFamily: "var(--font-quote)", fontSize: "0.94rem", opacity: 0.92 }}>
                {latestPost
                  ? latestPost.excerpt
                  : "Drop a .md file into content/blog/ to publish your programming notes."}
              </p>
            </div>
            <P5RLink
              href={latestPost ? `/blog/${latestPost.slug}` : "/blog"}
              stampLabel="READING"
              stampSub="DEV DISPATCH"
              className={`${ui.btn} ${ui.btnPaper} ${ui.btnSm}`}
            >
              <span>
                Read Latest
                <P5RArrow size={15} />
              </span>
            </P5RLink>
          </article>
        </P5RSlam>

        <P5RSlam delay={0.22} rotate={-1.5}>
          <article
            className={styles.teaserPanel}
            style={{
              ["--t-bg" as string]: "#0a0c14",
              ["--t-fg" as string]: "#f2f1e8",
              ["--t-shadow" as string]: "#f2f1e8",
              ["--t-rot" as string]: "-1deg",
            }}
          >
            <div>
              <span className={ui.badge}>
                <span>
                  BOOKSHELF {"//"} {finishedBookCount} READ
                </span>
              </span>
              <h2
                style={{
                  margin: "16px 0 8px",
                  fontFamily: "var(--font-body)",
                  fontWeight: 900,
                  fontSize: "1.8rem",
                  lineHeight: 1.08,
                  textTransform: "uppercase",
                }}
              >
                Currently Reading
              </h2>
              <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                {readingBooks.slice(0, 2).map((book) => (
                  <div key={book.id} className={styles.readingChip}>
                    {book.title} ({book.progress}%)
                  </div>
                ))}
              </div>
            </div>
            <P5RLink href="/bookshelf" stampLabel="BOOKSHELF" stampSub="LIBRARY ARCHIVE" className={`${ui.btn} ${ui.btnPaper} ${ui.btnSm}`}>
              <span>
                Open Shelf
                <P5RArrow size={15} />
              </span>
            </P5RLink>
          </article>
        </P5RSlam>
      </section>
    </div>
  );
}
