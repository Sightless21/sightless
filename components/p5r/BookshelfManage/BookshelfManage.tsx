"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { BookCategory, BookItem, BookRank, BookStatus } from "@/lib/books";
import ui from "../ui.module.css";
import styles from "./BookshelfManage.module.css";

const SPINE_PRESETS = [
  { label: "Slate Blue", bg: "#3b6fd8", fg: "#f8fafc" },
  { label: "Deep Navy", bg: "#1b2842", fg: "#dce6fa" },
  { label: "Soft Paper", bg: "#e8ecf3", fg: "#0f172a" },
  { label: "Steel Blue", bg: "#2c4c8a", fg: "#eef1f6" },
];

export function BookshelfManage({
  initialBooks,
  storageMode,
  authRequired,
}: {
  initialBooks: BookItem[];
  storageMode: "github" | "local";
  authRequired: boolean;
}) {
  const [books, setBooks] = useState<BookItem[]>(initialBooks);
  const [adminKey, setAdminKey] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("2026");
  const [pages, setPages] = useState("300");
  const [category, setCategory] = useState<BookCategory>("engineering");
  const [status, setStatus] = useState<BookStatus>("reading");
  const [rank, setRank] = useState<BookRank>("A");
  const [progress, setProgress] = useState("20");
  const [quote, setQuote] = useState("");
  const [notes, setNotes] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [presetIdx, setPresetIdx] = useState(0);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState("");

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    return () => {
      if (coverPreview.startsWith("blob:")) URL.revokeObjectURL(coverPreview);
    };
  }, [coverPreview]);

  function resetForm() {
    setEditingId(null);
    setTitle("");
    setAuthor("");
    setYear("2026");
    setPages("300");
    setCategory("engineering");
    setStatus("reading");
    setRank("A");
    setProgress("20");
    setQuote("");
    setNotes("");
    setCoverUrl("");
    setPresetIdx(0);
    setCoverFile(null);
    if (coverPreview.startsWith("blob:")) URL.revokeObjectURL(coverPreview);
    setCoverPreview("");
    setError("");
  }

  function startEdit(book: BookItem) {
    setEditingId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setYear(book.year);
    setPages(String(book.pages));
    setCategory(book.category);
    setStatus(book.status);
    setRank(book.rank);
    setProgress(String(book.progress));
    setQuote(book.quote);
    setNotes(book.notes);
    setCoverUrl(book.coverUrl ?? "");
    const pIdx = SPINE_PRESETS.findIndex((p) => p.bg === book.spineBg);
    setPresetIdx(pIdx >= 0 ? pIdx : 0);
    setCoverFile(null);
    setCoverPreview(book.coverUrl ?? "");
    setError("");
    setNotice("");
  }

  function handleCoverChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setCoverFile(file);
    if (coverPreview.startsWith("blob:")) URL.revokeObjectURL(coverPreview);
    setCoverPreview(file ? URL.createObjectURL(file) : coverUrl);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      setError("Title and author are required.");
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");
    try {
      const preset = SPINE_PRESETS[presetIdx];
      const fd = new FormData();
      if (editingId) fd.set("id", editingId);
      fd.set("title", title.trim());
      fd.set("author", author.trim());
      fd.set("year", year.trim() || "2026");
      fd.set("pages", pages.trim() || "250");
      fd.set("category", category);
      fd.set("status", status);
      fd.set("rank", rank);
      fd.set("progress", status === "finished" ? "100" : progress);
      fd.set("quote", quote.trim());
      fd.set("notes", notes.trim());
      fd.set("coverUrl", coverUrl.trim());
      fd.set("spineBg", preset.bg);
      fd.set("spineFg", preset.fg);
      if (coverFile) fd.set("cover", coverFile);

      const res = await fetch("/api/books", {
        method: editingId ? "PATCH" : "POST",
        headers: adminKey ? { "x-books-admin-key": adminKey } : undefined,
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save book.");
        return;
      }

      setBooks(data.books as BookItem[]);
      setNotice(
        `${editingId ? "Updated" : "Saved"} "${data.book.title}" via ${data.storage === "github" ? "GitHub API (Vercel redeploy triggered)" : "local books.json"}.`,
      );
      resetForm();
    } catch {
      setError("Network error while saving book.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(book: BookItem) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch(`/api/books?id=${encodeURIComponent(book.id)}`, {
        method: "DELETE",
        headers: adminKey ? { "x-books-admin-key": adminKey } : undefined,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to delete book.");
        return;
      }
      setBooks(data.books as BookItem[]);
      if (editingId === book.id) resetForm();
      setNotice(`Removed "${book.title}".`);
    } catch {
      setError("Network error while deleting book.");
    } finally {
      setBusy(false);
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(books, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "books.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <section className={ui.pageBanner}>
        <span className={ui.badge}>
          <span>PRIVATE ROUTE // {storageMode.toUpperCase()} STORAGE</span>
        </span>
        <h1 className={ui.pageBannerTitle}>Bookshelf Manager</h1>
        <p className={ui.pageBannerLead}>
          Unlisted studio route for managing books and cover uploads.{" "}
          {storageMode === "github"
            ? "Connected to GitHub API — changes commit directly to content/books/books.json for Vercel deploys."
            : "Writing locally to content/books/books.json. Set GITHUB_TOKEN & GITHUB_REPO on Vercel for live web commits."}
        </p>
      </section>

      {notice ? <div className={styles.notice}>{notice}</div> : null}

      <div className={styles.grid}>
        <section className={styles.panel}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 className={styles.panelTitle} style={{ margin: 0 }}>
              {editingId ? "Edit Book" : "Add New Book"}
            </h2>
            {editingId ? (
              <button type="button" className={`${ui.btn} ${ui.btnInk} ${ui.btnSm}`} onClick={resetForm}>
                <span>Cancel Edit</span>
              </button>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {authRequired ? (
              <div className={styles.field}>
                <label htmlFor="m-key">Admin Passkey (BOOKS_ADMIN_KEY)</label>
                <input
                  id="m-key"
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="Required for saving on Vercel"
                />
              </div>
            ) : null}

            <div className={styles.uploadRow}>
              {coverPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={coverPreview} alt="Cover preview" className={styles.preview} />
              ) : (
                <div className={styles.preview}>NO COVER</div>
              )}
              <div style={{ flex: 1, minWidth: 180 }}>
                <label
                  htmlFor="m-cover"
                  style={{
                    display: "block",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--text-muted)",
                    marginBottom: 6,
                  }}
                >
                  UPLOAD COVER (PNG, JPG, WEBP, GIF — MAX 5 MB)
                </label>
                <input
                  id="m-cover"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleCoverChange}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="m-cover-url">Or Cover Image URL (Optional)</label>
              <input
                id="m-cover-url"
                type="text"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                placeholder="/book-covers/my-book.jpg"
              />
            </div>

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="m-title">Title *</label>
                <input id="m-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className={styles.field}>
                <label htmlFor="m-author">Author *</label>
                <input id="m-author" type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="m-cat">Category</label>
                <select id="m-cat" value={category} onChange={(e) => setCategory(e.target.value as BookCategory)}>
                  <option value="engineering">Engineering</option>
                  <option value="design">Design</option>
                  <option value="fiction">Fiction</option>
                  <option value="mindset">Mindset</option>
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor="m-status">Status</label>
                <select id="m-status" value={status} onChange={(e) => setStatus(e.target.value as BookStatus)}>
                  <option value="reading">Reading</option>
                  <option value="finished">Finished</option>
                  <option value="queue">Queue</option>
                </select>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="m-rank">Rank</label>
                <select id="m-rank" value={rank} onChange={(e) => setRank(e.target.value as BookRank)}>
                  <option value="S">S — Must Read</option>
                  <option value="A">A — Great</option>
                  <option value="B">B — Solid</option>
                  <option value="C">C — Okay</option>
                </select>
              </div>
              <div className={styles.field}>
                <label htmlFor="m-year">Year</label>
                <input id="m-year" type="text" value={year} onChange={(e) => setYear(e.target.value)} />
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label htmlFor="m-pages">Pages</label>
                <input id="m-pages" type="number" min="1" value={pages} onChange={(e) => setPages(e.target.value)} />
              </div>
              <div className={styles.field}>
                <label htmlFor="m-progress">Progress (%)</label>
                <input
                  id="m-progress"
                  type="number"
                  min="0"
                  max="100"
                  disabled={status === "finished"}
                  value={status === "finished" ? "100" : progress}
                  onChange={(e) => setProgress(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label>Spine Color</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {SPINE_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.label}
                    type="button"
                    className={`${ui.chip} ${presetIdx === idx ? ui.chipActive : ""}`}
                    onClick={() => setPresetIdx(idx)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="m-quote">Favorite Quote</label>
              <input id="m-quote" type="text" value={quote} onChange={(e) => setQuote(e.target.value)} />
            </div>

            <div className={styles.field}>
              <label htmlFor="m-notes">Notes</label>
              <textarea id="m-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>

            {error ? (
              <div className={styles.error} role="alert">
                {error}
              </div>
            ) : null}

            <button type="submit" disabled={busy} className={`${ui.btn} ${ui.btnBlue}`} style={{ width: "100%" }}>
              <span>{busy ? "Saving..." : editingId ? "Save Changes" : "Add Book"}</span>
            </button>
          </form>
        </section>

        <section className={styles.panel}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 className={styles.panelTitle} style={{ margin: 0 }}>
              Library ({books.length})
            </h2>
            <button type="button" className={`${ui.btn} ${ui.btnInk} ${ui.btnSm}`} onClick={exportJson}>
              <span>Export JSON</span>
            </button>
          </div>

          <div className={styles.bookList}>
            {books.map((book) => (
              <div key={book.id} className={styles.bookRow}>
                <div className={styles.bookRowMain}>
                  <p className={styles.bookRowTitle}>{book.title}</p>
                  <p className={styles.bookRowMeta}>
                    {book.author} · {book.status} · {book.rank} · {book.progress}%
                  </p>
                </div>
                <div className={styles.rowActions}>
                  <button
                    type="button"
                    className={`${ui.btn} ${ui.btnInk} ${ui.btnSm}`}
                    onClick={() => startEdit(book)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className={styles.dangerBtn}
                    disabled={busy}
                    onClick={() => handleDelete(book)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
