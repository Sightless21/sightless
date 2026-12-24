---
title: File-Based Markdown Blogs Beat Heavy CMS Setup for Portfolios
date: 2026-12-18
category: Engineering
tags: [nextjs, markdown, typescript]
excerpt: Keep your personal programming notes in Git alongside your components — zero login forms, instant static generation, full control.
readTime: 4 min read
featured: false
draft: false
color: paper
---

When you're the *only* author on your personal portfolio, spinning up a database, auth layer, and rich-text admin panel is pure overhead. Your code editor already has syntax highlighting, snippets, search, and Git history.

## What You Actually Need

- A `content/blog/` folder with plain `.md` files
- A tiny zero-dependency frontmatter parser (`lib/blog.ts`)
- `generateStaticParams` in `app/blog/[slug]/page.tsx` so every post prerenders at build time
- A custom Markdown renderer so **code blocks**, **inline code**, and **callouts** inherit your site's exact visual identity

```ts
export function getAllPosts() {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("HOW_TO"))
    .map(parsePostFile)
    .filter((post) => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
```

## Bonus: Drafts Stay Out of Sight

Just set `draft: true` in the frontmatter while you're still tinkering with a post. When it's ready, flip it to `false`, commit, and ship.
