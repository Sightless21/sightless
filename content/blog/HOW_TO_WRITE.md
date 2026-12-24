# How to Write a New Blog Post (Sightless Dev Blog)

This blog is designed to be **authored directly in Markdown files inside `content/blog/`** (no public user submission form).

## Steps to Add a New Post
1. Create a new `.md` file inside `content/blog/`, for example `my-new-post.md` (the filename becomes the route `/blog/my-new-post`).
2. Add frontmatter at the top of the file:

```md
---
title: Your Post Title
date: 2026-12-30
category: Engineering
tags: [nextjs, css, motion]
excerpt: A concise 1-2 line summary shown on the /blog listing card.
readTime: 4 min read
featured: false
draft: false
color: paper
---

Write your Markdown content here!

## Section Heading
Supports **bold**, *italic*, `inline code`, lists, blockquotes, and fenced code blocks with a Copy button.

```ts
const hello = "Sightless";
```
```

## Card Color Options (`color`)
- `paper` — off-white paper surface, black border, Royal Blue shadow
- `blue` — Royal Blue surface, white text
- `black` — Phantom Black surface, white text

## Hiding Drafts
Set `draft: true` while working on a post. Drafts are hidden from `/blog` and the home page until flipped to `false`.
