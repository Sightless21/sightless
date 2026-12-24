---
title: Blue Without Looking Like Persona 3 Reload
date: 2026-12-10
category: Design
tags: [color, persona-5, css]
excerpt: How to swap Persona 5 Royal's iconic crimson for electric blue without accidentally drifting into calm underwater minimalism.
readTime: 3 min read
featured: false
draft: false
color: black
---

Color alone doesn't define a Persona game — **value contrast, silhouette, and typographic attitude** do.

If you use soft cyan gradients, frosted blur glass, thin hairline borders, and symmetrical rectangles, blue immediately whispers *Persona 3 Reload*.

## Rules for True P5R Blue

- **Lock to three hard values:** pitch black (`#050507`), razor off-white paper (`#f5f5ee`), and saturated Royal Blue (`#0038ff`).
- **Kill blur shadows:** replace `rgba(..., 0.25)` glows with crisp solid offsets like `8px 8px 0 #050507`.
- **Break the grid on purpose:** tilt headlines `-2deg`, skew command buttons `-12deg`, and overlap torn comic ribbons.
- **Add print texture:** halftone dot screens give solid blue areas real tactile energy.

```css
.p5r-card {
  border: 4px solid #050507;
  box-shadow: 8px 8px 0 #0038ff;
  clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%);
}
```

Once those rules click, you can run pure Royal Blue and still instantly feel the Phantom Thieves energy.
