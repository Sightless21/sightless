"use client";

import { useEffect, useState } from "react";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/lib/portfolio-data";
import { ArrowDiag, CloseGlyph, P5Star, ProjectMotif } from "./P5Icons";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Files" },
  { id: "web", label: "Web" },
  { id: "3d", label: "3D" },
  { id: "design", label: "Design" },
  { id: "systems", label: "Systems" },
];

export function ProjectsSection() {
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

  const visible =
    filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="work" className="section-block">
      <div className="section-head reveal">
        <div>
          <span className="p5-tag p5-tag--paper">
            <P5Star size={12} />
            03 // Selected Targets
          </span>
          <h2 className="p5-h2">
            Mock <span className="accent">projects</span> &amp; case dossiers.
          </h2>
        </div>

        <div className="filter-row" role="tablist" aria-label="Filter projects">
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={`filter-chip ${filter === item.id ? "is-active" : ""}`}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {visible.map((project, idx) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            className={`project-card reveal ${project.stagger && filter === "all" ? "project-card--stagger" : ""}`}
            style={{
              ["--card-bg" as string]: project.cardBg,
              ["--card-fg" as string]: project.cardFg,
              ["--card-border" as string]: project.cardBorder,
              ["--art-bg" as string]: project.artBg,
              ["--d" as string]: `${idx * 70}ms`,
            }}
          >
            <div className="project-card__art">
              <span className="project-card__code">{project.code}</span>
              <ProjectMotif motif={project.motif} accent={project.accent} />
            </div>

            <div>
              <span className="mono-kicker" style={{ color: "inherit", opacity: 0.72 }}>
                {project.year} · {project.role}
              </span>
              <h3 className="project-card__title" style={{ marginTop: 6 }}>
                {project.title}
              </h3>
            </div>

            <p className="project-card__summary">{project.summary}</p>

            <div className="project-card__tags">
              {project.stack.map((tech) => (
                <span key={tech} className="project-card__pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-card__foot">
              <span>Open Dossier</span>
              <ArrowDiag size={16} />
            </div>
          </button>
        ))}
      </div>

      {selected ? (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          onClick={() => setSelected(null)}
        >
          <div className="modal-dossier" onClick={(e) => e.stopPropagation()}>
            <div className="modal-dossier__head">
              <div>
                <span className="p5-tag p5-tag--sky">{selected.code} {"//"} MOCKUP</span>
                <h3 id="dossier-title" className="p5-h2" style={{ marginTop: 12 }}>
                  {selected.title}
                </h3>
                <p className="mono-kicker" style={{ marginTop: 6 }}>
                  {selected.subtitle} · {selected.year}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close project dossier"
                onClick={() => setSelected(null)}
              >
                <CloseGlyph />
              </button>
            </div>

            <p style={{ margin: "0 0 14px", color: "var(--paper)", lineHeight: 1.7 }}>
              {selected.story}
            </p>
            <p style={{ margin: 0, color: "var(--blue-sky)", fontFamily: "var(--font-quote)" }}>
              {selected.outcome}
            </p>

            <dl className="modal-dossier__stats">
              {selected.metrics.map((metric) => (
                <div key={metric.label} className="modal-dossier__stat">
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="p5-btn p5-btn--sky"
              >
                <span className="p5-btn__in">
                  Live Preview (Mock)
                  <ArrowDiag size={15} />
                </span>
              </a>
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="p5-btn p5-btn--ghost"
              >
                <span className="p5-btn__in">
                  Source Repo (Mock)
                  <ArrowDiag size={15} />
                </span>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
