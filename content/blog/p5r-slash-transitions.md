---
title: Building Persona 5 Royal Slash Transitions with Motion
date: 2026-12-24
category: Motion
tags: [motion, react, ui-craft]
excerpt: How to choreograph slow, theatrical multi-blade page wipes in Next.js App Router without fighting browser navigation.
readTime: 5 min read
featured: true
draft: false
color: blue
---

Why do most website transitions feel forgettable? Because they try to finish in `150ms` and disappear. **Persona 5 Royal** does the exact opposite: it commits to the drama, holds the graphic frame for a split second so your eye absorbs the silhouette, and then *snaps* into the next screen.

> Great UI motion isn't just smoothness — it's rhythm, contrast, and knowing when to hold a beat.

## The Three-Phase Blade Wipe

Instead of fading pages in and out, I wrap the entire App Router in a `P5RTransitionProvider` powered by `motion/react`:

1. **Cover (0–430ms):** Three jagged diagonal blades — paper white, Royal Blue halftone, and pitch black — slam inward from opposite edges.
2. **Hold (430–800ms):** A rotating comic starburst and bold page stamp (`MISSIONS`, `DEV BLOG`, `BOOKSHELF`) lock dead center while `router.push(href)` runs invisibly behind the curtain.
3. **Reveal (800–1260ms):** The blades slice back outward diagonally, letting the new route drop in with its own tilted entrance.

```tsx
const LABEL_MAP = {
  "/work": { label: "MISSIONS", sub: "SELECT TARGET" },
  "/blog": { label: "DEV BLOG", sub: "FIELD DISPATCH" },
  "/bookshelf": { label: "BOOKSHELF", sub: "LIBRARY ARCHIVE" },
};
```

## Keeping It Accessible & Snappy

- Only intercept **same-origin left-clicks** without modifier keys (`Cmd`, `Ctrl`, `Shift`), so opening posts in new tabs still works naturally.
- Scroll immediately to `top: 0` during the hold phase so the user never sees the scroll jump.
- Pair bold tilts (`-12deg` / `-2deg`) with crisp `3px–4px` solid borders and zero-blur offset shadows so it reads like screen-printed punk zine art rather than foggy glass.

---

Swap this sample post with your own notes anytime inside `content/blog/`.
