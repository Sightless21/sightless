import fs from "node:fs";
import path from "node:path";

export type BookStatus = "reading" | "finished" | "queue";
export type BookCategory = "engineering" | "design" | "fiction" | "mindset";
export type BookRank = "S" | "A" | "B" | "C";

export type BookItem = {
  id: string;
  title: string;
  author: string;
  year: string;
  category: BookCategory;
  status: BookStatus;
  rank: BookRank;
  progress: number;
  pages: number;
  coverUrl?: string;
  spineBg: string;
  spineFg: string;
  spineWidth: number;
  spineHeight: number;
  quote: string;
  notes: string;
};

export const BOOKS_REPO_PATH = "content/books/books.json";
export const BOOKS_FILE_PATH = path.join(process.cwd(), "content", "books", "books.json");
export const BOOK_COVERS_DIR = path.join(process.cwd(), "public", "book-covers");

export function isGitHubStorageConfigured(): boolean {
  return Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO);
}

export function isAdminKeyRequired(): boolean {
  return Boolean(process.env.BOOKS_ADMIN_KEY);
}

export function verifyAdminKey(provided: string | null | undefined): boolean {
  const expected = process.env.BOOKS_ADMIN_KEY;
  if (!expected) return true;
  return Boolean(provided && provided === expected);
}

export function readBooksFromJson(): BookItem[] {
  if (!fs.existsSync(BOOKS_FILE_PATH)) return [];
  try {
    const raw = fs.readFileSync(BOOKS_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BookItem[]) : [];
  } catch {
    return [];
  }
}

export function writeBooksToJson(books: BookItem[]) {
  fs.mkdirSync(path.dirname(BOOKS_FILE_PATH), { recursive: true });
  fs.writeFileSync(BOOKS_FILE_PATH, `${JSON.stringify(books, null, 2)}\n`, "utf8");
}

async function githubFetch(repoPath: string, init?: RequestInit) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  const branch = process.env.GITHUB_BRANCH || "main";
  const sep = repoPath.includes("?") ? "&" : "?";
  const url = `https://api.github.com/repos/${repo}/contents/${repoPath}${init?.method === "PUT" ? "" : `${sep}ref=${encodeURIComponent(branch)}`}`;
  return fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...init?.headers,
    },
    cache: "no-store",
  });
}

export async function readBooksLive(): Promise<BookItem[]> {
  if (!isGitHubStorageConfigured()) {
    return readBooksFromJson();
  }
  const res = await githubFetch(BOOKS_REPO_PATH);
  if (!res.ok) {
    return readBooksFromJson();
  }
  const json = (await res.json()) as { content?: string };
  if (!json.content) return readBooksFromJson();
  const decoded = Buffer.from(json.content, "base64").toString("utf8");
  const parsed = JSON.parse(decoded);
  return Array.isArray(parsed) ? (parsed as BookItem[]) : [];
}

async function putGitHubFile(repoPath: string, contentBase64: string, message: string) {
  const branch = process.env.GITHUB_BRANCH || "main";
  const existingRes = await githubFetch(repoPath);
  let sha: string | undefined;
  if (existingRes.ok) {
    const existing = (await existingRes.json()) as { sha?: string };
    sha = existing.sha;
  }

  const putRes = await githubFetch(repoPath, {
    method: "PUT",
    body: JSON.stringify({
      message,
      content: contentBase64,
      branch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub write failed (${putRes.status}): ${errText.slice(0, 180)}`);
  }
}

export async function saveBooksLive(books: BookItem[], message: string): Promise<"github" | "local"> {
  if (isGitHubStorageConfigured()) {
    const encoded = Buffer.from(`${JSON.stringify(books, null, 2)}\n`, "utf8").toString("base64");
    await putGitHubFile(BOOKS_REPO_PATH, encoded, message);
    return "github";
  }
  writeBooksToJson(books);
  return "local";
}

export async function saveCoverLive(
  fileName: string,
  buffer: Buffer,
  title: string,
): Promise<string> {
  if (isGitHubStorageConfigured()) {
    await putGitHubFile(
      `public/book-covers/${fileName}`,
      buffer.toString("base64"),
      `chore(books): upload cover for ${title}`,
    );
    return `/book-covers/${fileName}`;
  }
  fs.mkdirSync(BOOK_COVERS_DIR, { recursive: true });
  fs.writeFileSync(path.join(/*turbopackIgnore: true*/ BOOK_COVERS_DIR, fileName), buffer);
  return `/book-covers/${fileName}`;
}

export function slugifyBookId(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `book-${Date.now()}`;
}
