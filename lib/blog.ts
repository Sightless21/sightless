import fs from "node:fs";
import path from "node:path";

export type BlogPostMeta = {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  excerpt: string;
  readTime: string;
  featured: boolean;
  draft: boolean;
  color: "paper" | "blue" | "black";
};

export type BlogPost = BlogPostMeta & {
  content: string;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  content: string;
} {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: {}, content: normalized.trim() };
  }
  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) {
    return { data: {}, content: normalized.trim() };
  }

  const block = normalized.slice(4, end);
  const content = normalized.slice(end + 5).trim();
  const data: Record<string, string> = {};

  for (const line of block.split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    data[key] = val;
  }

  return { data, content };
}

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 180));
  return `${mins} min read`;
}

function toPost(slug: string, raw: string): BlogPost {
  const { data, content } = parseFrontmatter(raw);
  const tags = (data.tags ?? "")
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((t) => t.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);

  const colorRaw = data.color ?? "paper";
  const color = colorRaw === "blue" || colorRaw === "black" ? colorRaw : "paper";

  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "2026-12-24",
    category: data.category ?? "Engineering",
    tags,
    excerpt: data.excerpt ?? "",
    readTime: data.readTime ?? estimateReadTime(content),
    featured: data.featured === "true",
    draft: data.draft === "true",
    color,
    content,
  };
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("HOW_TO") && file !== "README.md");

  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      const post = toPost(slug, raw);
      return {
        slug: post.slug,
        title: post.title,
        date: post.date,
        category: post.category,
        tags: post.tags,
        excerpt: post.excerpt,
        readTime: post.readTime,
        featured: post.featured,
        draft: post.draft,
        color: post.color,
      };
    })
    .filter((post) => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const safeSlug = path.basename(slug);
  const filePath = path.join(BLOG_DIR, `${safeSlug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  return toPost(safeSlug, raw);
}
