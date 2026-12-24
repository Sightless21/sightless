"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { BookCategory, BookItem, BookStatus } from "@/lib/books";
import { P5RCloseIcon, P5RStar } from "../P5RShapes";
import ui from "../ui.module.css";
import styles from "./BookshelfView.module.css";

const STATUS_TABS: { id: "all" | BookStatus; label: string }[] = [
  { id: "all", label: "All Books" },
  { id: "reading", label: "Reading" },
  { id: "finished", label: "Finished" },
  { id: "queue", label: "Queue" },
];

const CAT_TABS: { id: "all" | BookCategory; label: string }[] = [
  { id: "all", label: "All Genres" },
  { id: "engineering", label: "Engineering" },
  { id: "design", label: "Design" },
  { id: "fiction", label: "Fiction" },
  { id: "mindset", label: "Mindset" },
];

export function BookshelfView({ initialBooks }: { initialBooks: BookItem[] }) {
  const [status, setStatus] = useState<"all" | BookStatus>("all");
  const [category, setCategory] = useState<"all" | BookCategory>("all");
  const [viewMode, setViewMode] = useState<"shelf" | "grid">("shelf");
  const [selected, setSelected] = useState<BookItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const filtered = initialBooks.filter((book) => {
    const okStatus = status === "all" || book.status === status;
    const okCat = category === "all" || book.category === category;
    return okStatus && okCat;
  });

  const finishedCount = initialBooks.filter((b) => b.status === "finished").length;
  const readingCount = initialBooks.filter((b) => b.status === "reading").length;
  const sRankCount = initialBooks.filter((b) => b.rank === "S").length;
  const totalPages = initialBooks
    .filter((b) => b.status === "finished")
    .reduce((sum, b) => sum + b.pages, 0);

  return (
    <div className={styles.root}>
      <section className={ui.pageBanner}>
        <span className={`${ui.badge} ${ui.badgeClean}`}>
          <span>
            <P5RStar size={11} />
            03 {"//"} PERSONAL BOOKSHELF
          </span>
        </span>
        <h1 className={ui.pageBannerTitleClean}>
          Sightless <span className={ui.accent}>Library</span>
        </h1>
        <p className={ui.pageBannerLeadClean}>
          A curated shelf of books I am reading, have finished, or keep queued next. Click any spine
          or cover to read notes and favorite quotes.
        </p>
      </section>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Finished</div>
          <div className={styles.statNum}>{finishedCount}</div>
        </div>
        <div className={`${styles.stat} ${styles.statBlue}`}>
          <div className={styles.statLabel}>Reading Now</div>
          <div className={styles.statNum}>{readingCount}</div>
        </div>
        <div className={`${styles.stat} ${styles.statBlack}`}>
          <div className={styles.statLabel}>S-Rank Picks</div>
          <div className={styles.statNum} style={{ color: "#dbe6ff" }}>{sRankCount}</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>Pages Read</div>
          <div className={styles.statNum}>{totalPages.toLocaleString()}</div>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={ui.filterBar} style={{ marginBottom: 0 }}>
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`${ui.chip} ${ui.chipClean} ${status === tab.id ? ui.chipActive : ""}`}
              onClick={() => setStatus(tab.id)}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className={ui.filterBar} style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`${ui.chip} ${ui.chipClean} ${viewMode === "shelf" ? ui.chipActive : ""}`}
            onClick={() => setViewMode("shelf")}
          >
            <span>Shelf Spines</span>
          </button>
          <button
            type="button"
            className={`${ui.chip} ${ui.chipClean} ${viewMode === "grid" ? ui.chipActive : ""}`}
            onClick={() => setViewMode("grid")}
          >
            <span>Cover Grid</span>
          </button>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={ui.filterBar} style={{ marginBottom: 0 }}>
          {CAT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`${ui.chip} ${ui.chipClean} ${category === tab.id ? ui.chipActive : ""}`}
              onClick={() => setCategory(tab.id)}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {viewMode === "shelf" ? (
        <div className={styles.shelfWrap}>
          <div className={styles.shelfRow}>
            {filtered.length === 0 ? (
              <p style={{ paddingBottom: 32, fontWeight: 700 }}>No books match this filter.</p>
            ) : (
              filtered.map((book, idx) => (
                <motion.button
                  key={book.id}
                  type="button"
                  className={styles.spine}
                  onClick={() => setSelected(book)}
                  style={{
                    ["--sp-w" as string]: `${book.spineWidth}px`,
                    ["--sp-h" as string]: `${book.spineHeight}px`,
                    ["--sp-bg" as string]: book.spineBg,
                    ["--sp-fg" as string]: book.spineFg,
                  }}
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.035, duration: 0.34 }}
                  aria-label={`${book.title} by ${book.author}`}
                >
                  {book.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={book.coverUrl} alt="" className={styles.spineCover} />
                  ) : null}
                  <span className={styles.spineYear}>
                    {book.status === "reading" ? "NOW" : book.year.slice(2)}
                  </span>
                  <span className={styles.spineTitle}>{book.title}</span>
                  <span className={styles.spineRank}>{book.rank}</span>
                </motion.button>
              ))
            )}
          </div>
          <div className={styles.shelfLedge} aria-hidden="true" />
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((book, idx) => (
            <motion.button
              key={book.id}
              type="button"
              className={ui.card}
              onClick={() => setSelected(book)}
              style={{
                textAlign: "left",
                cursor: "pointer",
                ["--c-bg" as string]: book.spineBg,
                ["--c-fg" as string]: book.spineFg,
                ["--c-border" as string]: book.spineBg === "#050507" || book.spineBg === "#0a0c14" ? "#f2f1e8" : "#0a0c14",
                ["--c-shadow" as string]: book.spineBg === "#1d4fd8" || book.spineBg === "#0038ff" ? "#f2f1e8" : "#1d4fd8",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span className={`${ui.badge} ${ui.badgeClean}`} style={{ ["--b-bg" as string]: "#0a0c14", ["--b-fg" as string]: "#fff" }}>
                  <span>{book.status}</span>
                </span>
                <span className={styles.rankBadge}>{book.rank}</span>
              </div>

              <div className={styles.coverFrame}>
                {book.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={book.coverUrl} alt={`${book.title} cover`} className={styles.coverImg} />
                ) : (
                  <div className={styles.coverPlaceholder}>{book.title}</div>
                )}
              </div>

              <div>
                <h2 className={styles.bookTitle}>{book.title}</h2>
                <p className={styles.bookMeta}>
                  {book.author} · {book.year} · {book.pages}p
                </p>
              </div>

              <div style={{ marginTop: "auto" }}>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFill} style={{ width: `${book.progress}%` }} />
                </div>
                <span className={styles.bookMeta}>
                  {book.progress}% · {book.category.toUpperCase()}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selected ? (
          <motion.div
            key="book-modal"
            className={ui.modalBg}
            role="dialog"
            aria-modal="true"
            onClick={() => setSelected(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className={ui.modal}
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.88, rotate: -3, y: 28, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, rotate: 2, y: 18, opacity: 0 }}
              transition={{ duration: 0.26 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  <span className={`${ui.badge} ${ui.badgeClean}`}>
                    <span>{selected.status.toUpperCase()}</span>
                  </span>
                  <span
                    className={`${ui.badge} ${ui.badgeClean}`}
                    style={{ ["--b-bg" as string]: "#0a0c14", ["--b-fg" as string]: "#fff" }}
                  >
                    <span>{selected.category.toUpperCase()}</span>
                  </span>
                  <span className={styles.rankBadge}>{selected.rank}</span>
                </div>
                <button
                  type="button"
                  className={`${ui.btn} ${ui.btnInk} ${ui.btnSm}`}
                  aria-label="Close book details"
                  onClick={() => setSelected(null)}
                >
                  <span>
                    <P5RCloseIcon size={18} />
                  </span>
                </button>
              </div>

              <div className={styles.modalCoverRow}>
                <div className={styles.modalCover} style={{ background: selected.spineBg, color: selected.spineFg }}>
                  {selected.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={selected.coverUrl} alt={`${selected.title} cover`} className={styles.coverImg} />
                  ) : (
                    <span className={styles.coverPlaceholder}>{selected.title}</span>
                  )}
                </div>

                <div>
                  <h2 style={{ margin: "0 0 6px", fontFamily: "var(--font-body)", fontWeight: 900, fontSize: "clamp(1.5rem, 3vw, 2.1rem)", lineHeight: 1.15 }}>
                    {selected.title}
                  </h2>
                  <p style={{ margin: "0 0 16px", fontFamily: "var(--font-mono)", fontSize: "0.84rem", color: "#1d4fd8", fontWeight: 700 }}>
                    {selected.author} · {selected.year} · {selected.pages} pages
                  </p>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.74rem", fontWeight: 700, marginBottom: 6 }}>
                    <span>PROGRESS</span>
                    <span>{selected.progress}%</span>
                  </div>
                  <div style={{ height: 14, border: "3px solid #0a0c14", background: "#dbe6ff" }}>
                    <div style={{ width: `${selected.progress}%`, height: "100%", background: "#1d4fd8" }} />
                  </div>
                </div>
              </div>

              <blockquote className={styles.quoteBox}>“{selected.quote}”</blockquote>

              <p style={{ margin: 0, lineHeight: 1.7 }}>
                <strong>My Notes:</strong> {selected.notes}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
