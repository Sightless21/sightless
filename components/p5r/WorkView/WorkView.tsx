"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ProjectMotif } from "@/components/portfolio/P5Icons";
import {
  PROJECTS,
  STACK_DISTRICTS,
  ZONE_META,
  type ProjectCategory,
  type ProjectItem,
} from "@/lib/portfolio-data";
import { P5RArrow, P5RCloseIcon, P5RStar } from "../P5RShapes";
import ui from "../ui.module.css";
import styles from "./WorkView.module.css";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Files" },
  { id: "web", label: "Web" },
  { id: "3d", label: "3D" },
  { id: "design", label: "Design" },
  { id: "systems", label: "Systems" },
];

export function WorkView() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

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

  const visible = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      <section className={ui.pageBanner}>
        <span className={ui.badge}>
          <span>
            <P5RStar size={11} />
            01 {"//"} MISSIONS ARCHIVE
          </span>
        </span>
        <h1 className={ui.pageBannerTitle}>
          Selected <span className={ui.accent}>Targets</span>
        </h1>
        <p className={ui.pageBannerLead}>
          Mockup portfolio case files in Royal Cobalt Persona 5 style — click any card to open its
          dossier.
        </p>
      </section>

      <div className={ui.filterBar} role="tablist" aria-label="Filter missions">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={`${ui.chip} ${filter === item.id ? ui.chipActive : ""}`}
            onClick={() => setFilter(item.id)}
          >
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <motion.div layout className={styles.workGrid}>
        <AnimatePresence mode="popLayout">
          {visible.map((project, idx) => {
            const isBlue = idx % 3 === 1;
            const isBlack = idx % 3 === 2;
            const bg = isBlue ? "#1d4fd8" : isBlack ? "#0a0c14" : "#f2f1e8";
            const fg = isBlue || isBlack ? "#ffffff" : "#0a0c14";
            const border = isBlack ? "#f2f1e8" : "#0a0c14";
            const shadow = isBlue ? "#f2f1e8" : "#1d4fd8";
            return (
              <motion.button
                key={project.id}
                layout
                type="button"
                onClick={() => setSelected(project)}
                className={ui.card}
                style={{
                  textAlign: "left",
                  cursor: "pointer",
                  ["--c-bg" as string]: bg,
                  ["--c-fg" as string]: fg,
                  ["--c-border" as string]: border,
                  ["--c-shadow" as string]: shadow,
                }}
                initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -1.2 : 1.2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.32 }}
              >
                <div className={styles.workArt} style={{ background: isBlue ? "#0a0c14" : "#1d4fd8" }}>
                  <span className={styles.workCode}>{project.code}</span>
                  <ProjectMotif motif={project.motif} accent="#dbe6ff" />
                </div>

                <div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", opacity: 0.8 }}>
                    {project.year} · {project.role}
                  </span>
                  <h2
                    style={{
                      margin: "6px 0 0",
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.7rem, 2.8vw, 2.35rem)",
                      lineHeight: 0.92,
                      textTransform: "uppercase",
                    }}
                  >
                    {project.title}
                  </h2>
                </div>

                <p style={{ margin: 0, fontSize: "0.95rem", opacity: 0.92 }}>{project.summary}</p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: "3px 9px",
                        border: "2px solid currentColor",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.66rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    paddingTop: 12,
                    borderTop: "2.5px dashed currentColor",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-hatty)",
                    fontSize: "0.8rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  <span>Inspect Case File</span>
                  <P5RArrow size={17} />
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <section className={styles.skillPanel}>
        <span className={ui.badge}>
          <span>24-CELL SKILL BOARD</span>
        </span>
        <h2 className={styles.skillTitle}>Confidant Arsenal</h2>
        <div className={styles.skillGrid}>
          {STACK_DISTRICTS.map((cell) => {
            const meta = ZONE_META[cell.zone];
            const bg =
              cell.zone === "frontend"
                ? "#1d4fd8"
                : cell.zone === "systems"
                  ? "#0a0c14"
                  : "#dbe6ff";
            const fg = cell.zone === "creative" ? "#0a0c14" : "#ffffff";
            return (
              <div
                key={cell.code}
                className={styles.skillCell}
                style={{ background: bg, color: fg }}
                title={meta.label}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", opacity: 0.8 }}>
                  {cell.code}
                </span>
                <span style={{ fontFamily: "var(--font-hatty)", fontSize: "0.78rem", textTransform: "uppercase" }}>
                  {cell.name}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {selected ? (
          <motion.div
            key="work-modal"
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
              initial={{ scale: 0.88, rotate: -3, y: 30, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, rotate: 2, y: 18, opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <div>
                  <span className={ui.badge}>
                    <span>
                      {selected.code} {"//"} MOCKUP
                    </span>
                  </span>
                  <h2
                    style={{
                      margin: "12px 0 6px",
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(2rem, 5vw, 3rem)",
                      lineHeight: 0.9,
                      textTransform: "uppercase",
                    }}
                  >
                    {selected.title}
                  </h2>
                  <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "#1d4fd8" }}>
                    {selected.subtitle} · {selected.year}
                  </p>
                </div>
                <button
                  type="button"
                  className={`${ui.btn} ${ui.btnInk} ${ui.btnSm}`}
                  aria-label="Close modal"
                  onClick={() => setSelected(null)}
                >
                  <span>
                    <P5RCloseIcon size={18} />
                  </span>
                </button>
              </div>

              <p style={{ margin: "18px 0 12px", lineHeight: 1.7 }}>{selected.story}</p>
              <p style={{ margin: 0, fontFamily: "var(--font-quote)", color: "#1d4fd8", fontWeight: 700 }}>
                {selected.outcome}
              </p>

              <div className={styles.statsGrid}>
                {selected.metrics.map((m) => (
                  <div key={m.label} className={styles.statBox}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#dbe6ff" }}>
                      {m.label}
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem" }}>
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a href={selected.liveUrl} target="_blank" rel="noreferrer" className={`${ui.btn} ${ui.btnBlue}`}>
                  <span>
                    Live Demo (Mock)
                    <P5RArrow size={16} />
                  </span>
                </a>
                <a href={selected.repoUrl} target="_blank" rel="noreferrer" className={`${ui.btn} ${ui.btnPaper}`}>
                  <span>
                    Source Repo (Mock)
                    <P5RArrow size={16} />
                  </span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
