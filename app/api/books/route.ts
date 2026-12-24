import { NextResponse } from "next/server";
import {
  isAdminKeyRequired,
  isGitHubStorageConfigured,
  readBooksLive,
  saveBooksLive,
  saveCoverLive,
  slugifyBookId,
  verifyAdminKey,
  type BookCategory,
  type BookItem,
  type BookRank,
  type BookStatus,
} from "@/lib/books";

const ALLOWED_CATEGORIES: BookCategory[] = ["engineering", "design", "fiction", "mindset"];
const ALLOWED_STATUSES: BookStatus[] = ["reading", "finished", "queue"];
const ALLOWED_RANKS: BookRank[] = ["S", "A", "B", "C"];
const ALLOWED_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
const MAX_COVER_BYTES = 5 * 1024 * 1024;

function getAdminKeyFromRequest(req: Request, form?: FormData): string | null {
  return (
    req.headers.get("x-books-admin-key") ??
    (form ? String(form.get("adminKey") ?? "") : null) ??
    null
  );
}

export async function GET() {
  const books = await readBooksLive();
  return NextResponse.json({
    books,
    storage: isGitHubStorageConfigured() ? "github" : "local",
    authRequired: isAdminKeyRequired(),
  });
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    if (!verifyAdminKey(getAdminKeyFromRequest(req, form))) {
      return NextResponse.json({ error: "Invalid admin key." }, { status: 401 });
    }

    const title = String(form.get("title") ?? "").trim();
    const author = String(form.get("author") ?? "").trim();
    if (!title || !author) {
      return NextResponse.json(
        { error: "Title and author are required." },
        { status: 400 },
      );
    }

    const rawCategory = String(form.get("category") ?? "engineering");
    const category: BookCategory = ALLOWED_CATEGORIES.includes(rawCategory as BookCategory)
      ? (rawCategory as BookCategory)
      : "engineering";

    const rawStatus = String(form.get("status") ?? "reading");
    const status: BookStatus = ALLOWED_STATUSES.includes(rawStatus as BookStatus)
      ? (rawStatus as BookStatus)
      : "reading";

    const rawRank = String(form.get("rank") ?? "A");
    const rank: BookRank = ALLOWED_RANKS.includes(rawRank as BookRank)
      ? (rawRank as BookRank)
      : "A";

    const year = String(form.get("year") ?? "2026").trim() || "2026";
    const pages = Math.max(1, Number(form.get("pages") ?? 250) || 250);
    const rawProgress = Number(form.get("progress") ?? (status === "finished" ? 100 : 0));
    const progress =
      status === "finished"
        ? 100
        : Math.min(100, Math.max(0, Number.isFinite(rawProgress) ? rawProgress : 0));
    const quote = String(form.get("quote") ?? "").trim();
    const notes = String(form.get("notes") ?? "").trim();
    const spineBg = String(form.get("spineBg") ?? "#3b6fd8").trim() || "#3b6fd8";
    const spineFg = String(form.get("spineFg") ?? "#ffffff").trim() || "#ffffff";

    const books = await readBooksLive();
    let id = slugifyBookId(title);
    if (books.some((b) => b.id === id)) {
      id = `${id}-${Date.now().toString().slice(-4)}`;
    }

    let coverUrl = String(form.get("coverUrl") ?? "").trim();
    const coverFile = form.get("cover");
    if (coverFile instanceof File && coverFile.size > 0) {
      if (coverFile.size > MAX_COVER_BYTES) {
        return NextResponse.json(
          { error: "Cover image must be 5 MB or smaller." },
          { status: 400 },
        );
      }
      const ext = ALLOWED_EXT[coverFile.type];
      if (!ext) {
        return NextResponse.json(
          { error: "Cover image must be PNG, JPG, WEBP, or GIF." },
          { status: 400 },
        );
      }
      const buffer = Buffer.from(await coverFile.arrayBuffer());
      coverUrl = await saveCoverLive(`${id}${ext}`, buffer, title);
    }

    const newBook: BookItem = {
      id,
      title,
      author,
      year,
      category,
      status,
      rank,
      progress,
      pages,
      coverUrl,
      spineBg,
      spineFg,
      spineWidth: 56,
      spineHeight: 228,
      quote: quote || "Added to the Sightless Library.",
      notes: notes || "Notes coming soon.",
    };

    const nextBooks = [newBook, ...books];
    const storage = await saveBooksLive(nextBooks, `chore(books): add ${title}`);

    return NextResponse.json({ book: newBook, books: nextBooks, storage }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not save book.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const form = await req.formData();
    if (!verifyAdminKey(getAdminKeyFromRequest(req, form))) {
      return NextResponse.json({ error: "Invalid admin key." }, { status: 401 });
    }

    const id = String(form.get("id") ?? "").trim();
    if (!id) {
      return NextResponse.json({ error: "Book id is required." }, { status: 400 });
    }

    const books = await readBooksLive();
    const index = books.findIndex((b) => b.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Book not found." }, { status: 404 });
    }

    const current = books[index];
    const rawStatus = String(form.get("status") ?? current.status);
    const status: BookStatus = ALLOWED_STATUSES.includes(rawStatus as BookStatus)
      ? (rawStatus as BookStatus)
      : current.status;
    const rawCategory = String(form.get("category") ?? current.category);
    const category: BookCategory = ALLOWED_CATEGORIES.includes(rawCategory as BookCategory)
      ? (rawCategory as BookCategory)
      : current.category;
    const rawRank = String(form.get("rank") ?? current.rank);
    const rank: BookRank = ALLOWED_RANKS.includes(rawRank as BookRank)
      ? (rawRank as BookRank)
      : current.rank;
    const rawProgress = Number(form.get("progress") ?? current.progress);
    const progress =
      status === "finished"
        ? 100
        : Math.min(100, Math.max(0, Number.isFinite(rawProgress) ? rawProgress : current.progress));

    let coverUrl = form.has("coverUrl") ? String(form.get("coverUrl") ?? "").trim() : current.coverUrl ?? "";
    const coverFile = form.get("cover");
    if (coverFile instanceof File && coverFile.size > 0) {
      if (coverFile.size > MAX_COVER_BYTES) {
        return NextResponse.json(
          { error: "Cover image must be 5 MB or smaller." },
          { status: 400 },
        );
      }
      const ext = ALLOWED_EXT[coverFile.type];
      if (!ext) {
        return NextResponse.json(
          { error: "Cover image must be PNG, JPG, WEBP, or GIF." },
          { status: 400 },
        );
      }
      const buffer = Buffer.from(await coverFile.arrayBuffer());
      coverUrl = await saveCoverLive(`${id}${ext}`, buffer, current.title);
    }

    const updated: BookItem = {
      ...current,
      title: String(form.get("title") ?? current.title).trim() || current.title,
      author: String(form.get("author") ?? current.author).trim() || current.author,
      year: String(form.get("year") ?? current.year).trim() || current.year,
      pages: Math.max(1, Number(form.get("pages") ?? current.pages) || current.pages),
      category,
      status,
      rank,
      progress,
      coverUrl,
      quote: String(form.get("quote") ?? current.quote).trim(),
      notes: String(form.get("notes") ?? current.notes).trim(),
    };

    const nextBooks = [...books];
    nextBooks[index] = updated;
    const storage = await saveBooksLive(nextBooks, `chore(books): update ${updated.title}`);

    return NextResponse.json({ book: updated, books: nextBooks, storage });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update book.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    if (!verifyAdminKey(getAdminKeyFromRequest(req))) {
      return NextResponse.json({ error: "Invalid admin key." }, { status: 401 });
    }
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json({ error: "Book id is required." }, { status: 400 });
    }

    const books = await readBooksLive();
    const target = books.find((b) => b.id === id);
    if (!target) {
      return NextResponse.json({ error: "Book not found." }, { status: 404 });
    }
    const nextBooks = books.filter((b) => b.id !== id);
    const storage = await saveBooksLive(nextBooks, `chore(books): remove ${target.title}`);

    return NextResponse.json({ books: nextBooks, storage });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not delete book.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
