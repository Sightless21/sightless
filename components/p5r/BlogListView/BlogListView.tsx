"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { BlogPostMeta } from "@/lib/blog";
import { P5RArrow, P5RStar } from "../P5RShapes";
import { P5RLink } from "../P5RTransition/P5RTransition";
import ui from "../ui.module.css";
import styles from "./BlogListView.module.css";

export function BlogListView({ posts }: { posts: BlogPostMeta[] }) {
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = posts.filter((post) => {
    const matchCat = cat === "All" || post.category === cat;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  return (
    <div>
      <section className={ui.pageBanner}>
        <span className={ui.badge}>
          <span>
            <P5RStar size={11} />
            02 {"//"} OWNER-WRITTEN DEV BLOG
          </span>
        </span>
        <h1 className={ui.pageBannerTitle}>
          Field <span className={ui.accent}>Dispatches</span>
        </h1>
        <p className={ui.pageBannerLead}>
          Personal programming notes authored directly in Markdown inside{" "}
          <code style={{ fontFamily: "var(--font-mono)" }}>content/blog/</code> (no public
          submissions). See{" "}
          <code style={{ fontFamily: "var(--font-mono)" }}>content/blog/HOW_TO_WRITE.md</code> to
          add a new post.
        </p>
      </section>

      <div className={styles.controls}>
        <div className={ui.filterBar} style={{ marginBottom: 0 }}>
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`${ui.chip} ${cat === item ? ui.chipActive : ""}`}
              onClick={() => setCat(item)}
            >
              <span>{item}</span>
            </button>
          ))}
        </div>

        <input
          type="search"
          className={styles.search}
          placeholder="Search title / tag..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search blog posts"
        />
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>No matching posts found.</div>
      ) : (
        <div className={styles.layout}>
          {filtered.map((post, idx) => {
            const isBlue = post.color === "blue";
            const isBlack = post.color === "black";
            const bg = isBlue ? "#1d4fd8" : isBlack ? "#0a0c14" : "#f2f1e8";
            const fg = isBlue || isBlack ? "#ffffff" : "#0a0c14";
            const border = isBlack ? "#f2f1e8" : "#0a0c14";
            const shadow = isBlue ? "#f2f1e8" : "#1d4fd8";
            const isFeatured = post.featured && idx === 0 && cat === "All" && !query;

            return (
              <motion.article
                key={post.slug}
                className={`${ui.card} ${isFeatured ? styles.featured : ""}`}
                style={{
                  ["--c-bg" as string]: bg,
                  ["--c-fg" as string]: fg,
                  ["--c-border" as string]: border,
                  ["--c-shadow" as string]: shadow,
                }}
                initial={{ opacity: 0, y: 24, rotate: idx % 2 === 0 ? -0.9 : 0.9 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.38 }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
                  <span
                    className={ui.badge}
                    style={{
                      ["--b-bg" as string]: isBlue ? "#0a0c14" : "#1d4fd8",
                      ["--b-fg" as string]: "#ffffff",
                    }}
                  >
                    <span>{post.category}</span>
                  </span>
                  {post.featured ? (
                    <span className={ui.badge} style={{ ["--b-bg" as string]: "#f2f1e8", ["--b-fg" as string]: "#0a0c14" }}>
                      <span>FEATURED</span>
                    </span>
                  ) : null}
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", opacity: 0.85, marginLeft: "auto" }}>
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h2
                  style={{
                    margin: "4px 0 0",
                    fontFamily: "var(--font-display)",
                    fontSize: isFeatured ? "clamp(1.9rem, 4vw, 3.2rem)" : "clamp(1.55rem, 2.4vw, 2.1rem)",
                    lineHeight: 0.95,
                    textTransform: "uppercase",
                  }}
                >
                  {post.title}
                </h2>

                <p style={{ margin: 0, fontFamily: "var(--font-quote)", fontSize: "1rem", opacity: 0.92 }}>
                  {post.excerpt}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                  {post.tags.map((tag) => (
                    <span key={tag} className={styles.tagPill}>
                      #{tag}
                    </span>
                  ))}
                </div>

                <div style={{ marginTop: 6 }}>
                  <P5RLink
                    href={`/blog/${post.slug}`}
                    stampLabel="READING"
                    stampSub={post.category.toUpperCase()}
                    className={`${ui.btn} ${ui.btnSm} ${isBlue || isBlack ? ui.btnPaper : ui.btnBlue}`}
                  >
                    <span>
                      Read Dispatch
                      <P5RArrow size={15} />
                    </span>
                  </P5RLink>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
