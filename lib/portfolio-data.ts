export type NavItem = {
  id: string;
  num: string;
  label: string;
  short: string;
  tileClass: string;
  sheetBg: string;
  sheetFg: string;
};

export type LaneStage = {
  num: string;
  title: string;
  desc: string;
  time: string;
  bg: string;
  fg: string;
  border?: string;
};

export type ProjectCategory = "all" | "web" | "3d" | "systems" | "design";

export type ProjectItem = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  year: string;
  role: string;
  summary: string;
  story: string;
  outcome: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  cardBg: string;
  cardFg: string;
  cardBorder: string;
  artBg: string;
  accent: string;
  stagger?: boolean;
  motif: "prism" | "grid" | "orbit" | "blades";
  metrics: { label: string; value: string }[];
};

export type ZoneId = "frontend" | "systems" | "creative";

export type DistrictCell = {
  code: string;
  name: string;
  zone: ZoneId;
  core?: boolean;
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  note: string;
};

export const PROFILE = {
  codename: "Sightless",
  mockRealName: "Phanupong Poungbaidee",
  role: "Creative Engineer & Interface Architect",
  location: "Bangkok, TH (Mock)",
  timezone: "UTC+07",
  email: "pou.phanupong@gmail.com",
  phone: "+66 91-719-8228",
  availability: "Open for Q1 2027",
  arcana: "00 // The Fool (Blue)",
  rank: "LV 99",
  updated: "DEC 2026",
  tagline:
    "Crafting bold web interfaces, interactive 3D worlds, and sharp design systems — built in Persona 5 Royal Blue style with zero fluff.",
  socialLinks: [
    { label: "GitHub", handle: "@sightless-mock", href: "https://github.com/Sightless21", note: "Mock" },
    { label: "X / Twitter", handle: "@sightless_ui", href: "https://x.com/sightless_ui", note: "Mock" },
    { label: "LinkedIn", handle: "/in/sightless-mock", href: "https://linkedin.com/in/sightless-mock", note: "Mock" },
    { label: "Dribbble", handle: "@sightless", href: "https://dribbble.com/sightless-mock", note: "Mock" },
  ] satisfies SocialLink[],
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: "work",
    num: "01",
    label: "Work",
    short: "Work",
    tileClass: "rail-tile--1",
    sheetBg: "#1846ff",
    sheetFg: "#fafcff",
  },
  {
    id: "craft",
    num: "02",
    label: "Craft",
    short: "Craft",
    tileClass: "rail-tile--2",
    sheetBg: "#23a8ff",
    sheetFg: "#060913",
  },
  {
    id: "stack",
    num: "03",
    label: "Stack",
    short: "Stack",
    tileClass: "rail-tile--3",
    sheetBg: "#4660ff",
    sheetFg: "#fafcff",
  },
  {
    id: "contact",
    num: "04",
    label: "Contact",
    short: "Ping",
    tileClass: "rail-tile--4",
    sheetBg: "#f2f4f8",
    sheetFg: "#060913",
  },
];

export const TICKER_ITEMS = [
  "SIGHTLESS PORTFOLIO",
  "VELVET BLUE EDITION",
  "NEXT.JS + REACT + 3D",
  "ZERO RED POLICY",
  "MOCKUP DATA READY",
  "INTERACTIVE SYSTEMS",
  "DESIGN + ENGINEERING",
];

/** Five colour-coded stages echoing the 8B template's "Five lanes" opening, shifted strictly to the Blue spectrum */
export const CRAFT_LANES: LaneStage[] = [
  {
    num: "01",
    title: "Recon & Framing",
    desc: "Dissect the problem, map user intent, and strip away noise before opening Figma or VS Code.",
    time: "WEEK 01",
    bg: "#1846ff",
    fg: "#fafcff",
  },
  {
    num: "02",
    title: "Visual Direction",
    desc: "Set bold typographic hierarchy, grid discipline, color contrast, and signature interactive attitude.",
    time: "WEEK 01–02",
    bg: "#23a8ff",
    fg: "#060913",
  },
  {
    num: "03",
    title: "System Architecture",
    desc: "Type-safe Next.js App Router, reusable tokens, clean component seams, and zero fragile hacks.",
    time: "WEEK 02–03",
    bg: "#f2f4f8",
    fg: "#060913",
  },
  {
    num: "04",
    title: "Motion & 3D Polish",
    desc: "GPU-friendly choreography, perspective depth, tactile hover states, and reduced-motion fallbacks.",
    time: "WEEK 03–04",
    bg: "#4660ff",
    fg: "#fafcff",
  },
  {
    num: "05",
    title: "Ship & Iterate",
    desc: "Accessibility checks, Lighthouse tuning, clean handoff docs, and real-world telemetry.",
    time: "LAUNCH",
    bg: "#0b1224",
    fg: "#bcd6ff",
    border: "#4d88ff",
  },
];

export const BENTO_INCLUDED = {
  mainFigure: "24+",
  mainLabel: "Mock Shipped Interfaces",
  mainNote:
    "Placeholder showcase metrics representing Sightless's target scope: full-stack web builds, kinetic product sites, and custom UI systems.",
  engineering: [
    "Next.js App Router & TypeScript",
    "Tailwind v4 + Design Token Architecture",
    "Responsive Mobile-First Layouts",
    "WCAG Keyboard & Focus Hygiene",
  ],
  visuals: [
    "Persona 5 Royal-inspired Graphic Direction",
    "Spline-style 3D Perspective Showcases",
    "Micro-interactions & Scroll Choreography",
    "Crisp Zero-Dependency SVG Artwork",
  ],
  availabilityHours: "40h",
  availabilityNote: "Weekly sprint capacity reserved for one focused build at a time (mock).",
};

export const TUNNEL_NODES = [
  { label: "UI SYSTEMS", meta: "TOKENS / GRID", nx: -180, ny: -90, delay: "0s", color: "#23a8ff" },
  { label: "WEBGL / 3D", meta: "DEPTH / SHADERS", nx: 175, ny: -70, delay: "-2.8s", color: "#bcd6ff" },
  { label: "NEXT.JS 16", meta: "RSC / TURBOPACK", nx: -165, ny: 85, delay: "-5.6s", color: "#4d88ff" },
  { label: "MOTION LAB", meta: "60FPS / CSS", nx: 165, ny: 92, delay: "-8.4s", color: "#23a8ff" },
  { label: "DESIGN OPS", meta: "DOCS / QA", nx: 0, ny: -128, delay: "-11.2s", color: "#fafcff" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "velvet-os",
    code: "FILE // 01",
    title: "Velvet OS Console",
    subtitle: "Spatial Dashboard & Command Surface",
    category: "web",
    year: "2026",
    role: "Lead Frontend (Mock)",
    summary: "A high-contrast observability dashboard inspired by Persona 5 tactical menus and Vercel analytics precision.",
    story:
      "Built as a concept operating console for monitoring distributed deployments, latency budgets, and error spikes in real time. Keyboard-first navigation, instant command palette, and zero visual clutter.",
    outcome: "Mock result: cut triage time by 42% across 180 simulated incident workflows.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Radix"],
    liveUrl: "https://example.com/velvet-os-mock",
    repoUrl: "https://github.com/sightless-mock/velvet-os",
    cardBg: "#f2f4f8",
    cardFg: "#060913",
    cardBorder: "#060913",
    artBg: "#1846ff",
    accent: "#23a8ff",
    motif: "prism",
    metrics: [
      { label: "Lighthouse", value: "99/100" },
      { label: "Latency UI", value: "16ms" },
      { label: "Components", value: "64" },
    ],
  },
  {
    id: "azure-tunnel",
    code: "FILE // 02",
    title: "Azure Tunnel Lab",
    subtitle: "Interactive 3D Product Storytelling",
    category: "3d",
    year: "2026",
    role: "Creative Developer (Mock)",
    summary: "A perspective-driven landing experience blending Spline-inspired spatial staging with comic halftone typography.",
    story:
      "Explores how CSS 3D transforms and lightweight pointer parallax can evoke depth without loading multi-megabyte scenes on mobile connections. Gracefully flattens under reduced motion.",
    outcome: "Mock result: 3.1x average session duration with <120KB initial JS payload.",
    stack: ["React 19", "CSS 3D", "Three.js", "GLSL"],
    liveUrl: "https://example.com/azure-tunnel-mock",
    repoUrl: "https://github.com/sightless-mock/azure-tunnel",
    cardBg: "#1846ff",
    cardFg: "#fafcff",
    cardBorder: "#fafcff",
    artBg: "#060913",
    accent: "#bcd6ff",
    stagger: true,
    motif: "grid",
    metrics: [
      { label: "Frame Rate", value: "60 FPS" },
      { label: "JS Budget", value: "112 KB" },
      { label: "Scenes", value: "08" },
    ],
  },
  {
    id: "phantom-tokens",
    code: "FILE // 03",
    title: "Phantom UI Kit",
    subtitle: "Multi-Brand Design Token Engine",
    category: "design",
    year: "2025",
    role: "Design Systems (Mock)",
    summary: "A sharp, accessible React component library combining Family-level geometric clarity with Liquid Glass overlays.",
    story:
      "Standardizes typography ramps, elevation rules, focus rings, and interactive button physics across web apps and documentation sites. Ships automated contrast checks for every theme preset.",
    outcome: "Mock result: adopted across 5 internal prototypes with zero accessibility regressions.",
    stack: ["Figma", "CSS Vars", "Storybook", "CVA"],
    liveUrl: "https://example.com/phantom-ui-mock",
    repoUrl: "https://github.com/sightless-mock/phantom-ui",
    cardBg: "#23a8ff",
    cardFg: "#060913",
    cardBorder: "#060913",
    artBg: "#0b28a8",
    accent: "#fafcff",
    motif: "orbit",
    metrics: [
      { label: "Tokens", value: "320+" },
      { label: "Primitives", value: "42" },
      { label: "A11y Score", value: "100%" },
    ],
  },
  {
    id: "pulse-gateway",
    code: "FILE // 04",
    title: "Pulse API Grid",
    subtitle: "Developer Docs & Edge Sandbox",
    category: "systems",
    year: "2025",
    role: "Full-Stack Engineer (Mock)",
    summary: "Interactive API explorer and rate-limit visualizer designed with strict monospace clarity and zero-friction onboarding.",
    story:
      "Combines streaming request inspectors, auto-generated SDK snippets, and edge region maps into one fast single-page application. Built for developers who hate bloated docs.",
    outcome: "Mock result: mock onboarding completion jumped from 54% to 87%.",
    stack: ["TypeScript", "Edge Runtime", "PostgreSQL", "MDX"],
    liveUrl: "https://example.com/pulse-api-mock",
    repoUrl: "https://github.com/sightless-mock/pulse-api",
    cardBg: "#0b1224",
    cardFg: "#f2f4f8",
    cardBorder: "#4d88ff",
    artBg: "#14203d",
    accent: "#23a8ff",
    stagger: true,
    motif: "blades",
    metrics: [
      { label: "Endpoints", value: "48" },
      { label: "Regions", value: "12" },
      { label: "TTFB", value: "48ms" },
    ],
  },
];

export const ZONE_META: Record<
  ZoneId,
  { label: string; desc: string; bg: string; fg: string; swatch: string }
> = {
  frontend: {
    label: "Frontend Core",
    desc: "React, Next.js, TypeScript & modern UI architecture",
    bg: "#1846ff",
    fg: "#fafcff",
    swatch: "#1846ff",
  },
  systems: {
    label: "Systems & Data",
    desc: "APIs, databases, tooling & deployment pipelines",
    bg: "#23a8ff",
    fg: "#060913",
    swatch: "#23a8ff",
  },
  creative: {
    label: "Visual & 3D Craft",
    desc: "Motion, shaders, design systems & tactile polish",
    bg: "#bcd6ff",
    fg: "#060913",
    swatch: "#bcd6ff",
  },
};

/** 24-cell district board echoing the 8B template's pick-up zone grid */
export const STACK_DISTRICTS: DistrictCell[] = [
  { code: "F01", name: "Next.js", zone: "frontend", core: true },
  { code: "F02", name: "React 19", zone: "frontend" },
  { code: "F03", name: "TypeScript", zone: "frontend" },
  { code: "C01", name: "Design Tokens", zone: "creative" },
  { code: "S01", name: "Node.js", zone: "systems" },
  { code: "S02", name: "Bun", zone: "systems" },
  { code: "F04", name: "Tailwind v4", zone: "frontend" },
  { code: "F05", name: "Radix / Base", zone: "frontend" },
  { code: "C02", name: "Motion CSS", zone: "creative", core: true },
  { code: "C03", name: "Spline 3D", zone: "creative" },
  { code: "S03", name: "REST / RPC", zone: "systems" },
  { code: "S04", name: "PostgreSQL", zone: "systems", core: true },
  { code: "F06", name: "A11y ARIA", zone: "frontend" },
  { code: "C04", name: "Figma Auto", zone: "creative" },
  { code: "C05", name: "SVG Systems", zone: "creative" },
  { code: "C06", name: "WebGL", zone: "creative" },
  { code: "S05", name: "Prisma / SQL", zone: "systems" },
  { code: "S06", name: "Redis Cache", zone: "systems" },
  { code: "F07", name: "State Logic", zone: "frontend" },
  { code: "F08", name: "Forms & Zod", zone: "frontend" },
  { code: "C07", name: "Typography", zone: "creative" },
  { code: "C08", name: "Glass UI", zone: "creative" },
  { code: "S07", name: "CI / Vercel", zone: "systems" },
  { code: "S08", name: "Playwright", zone: "systems" },
];

export const KINETIC_PANELS = [
  {
    num: "01",
    word: "Unusual?",
    note: "Good. Generic SaaS templates blend into the fog. Memorable interfaces own their silhouette.",
    cls: "kinetic-panel--1",
  },
  {
    num: "02",
    word: "Intentional.",
    note: "Every slash, skew, halftone dot, and blue accent serves hierarchy, readability, and speed.",
    cls: "kinetic-panel--2",
  },
  {
    num: "03",
    word: "Let's Build.",
    note: "Swap the mock dossier with real launches whenever ready — the system is built to scale cleanly.",
    cls: "kinetic-panel--3",
  },
];

export const JARGON_PAIRS = [
  { old: "Synergistic UX", plain: "Buttons sit where your thumb expects them, and nothing wastes a click." },
  { old: "Pixel-Perfect", plain: "Layouts hold together from a 360px phone up to an ultrawide display." },
  { old: "Hyper-Scalable", plain: "Clean TypeScript modules you can delete, replace, or extend next year." },
  { old: "AI-First Magic", plain: "Smart automation only where it genuinely saves time — never gimmicks." },
  { old: "Delightful Polish", plain: "Crisp focus rings, instant hover response, and zero layout shift." },
];

export const REEL_ITEMS = [
  { id: "R-01", title: "Blue Room Auth", result: "Passkey UI concept", bg: "#1846ff", fg: "#fafcff" },
  { id: "R-02", title: "Metro Timetable", result: "Realtime SVG map", bg: "#0b1224", fg: "#bcd6ff" },
  { id: "R-03", title: "Arcana CLI Docs", result: "Search-first MDX", bg: "#23a8ff", fg: "#060913" },
  { id: "R-04", title: "Koto Audio Pad", result: "WebAudio synth UI", bg: "#f2f4f8", fg: "#060913" },
  { id: "R-05", title: "Cobalt Kanban", result: "Drag-free keyboard", bg: "#4660ff", fg: "#fafcff" },
  { id: "R-06", title: "Nightfall Notes", result: "Offline markdown", bg: "#14203d", fg: "#f2f4f8" },
  { id: "R-07", title: "Glass Launcher", result: "Command palette", bg: "#bcd6ff", fg: "#060913" },
  { id: "R-08", title: "Velvet Charts", result: "Zero-bloat plots", bg: "#1846ff", fg: "#fafcff" },
];

export const MOCK_QUOTES = [
  {
    quote: "“Sightless turned a cluttered feature spec into a bold interface our testers immediately remembered.”",
    author: "Mock Collaborator A — Product Lead",
    bg: "#f2f4f8",
    fg: "#060913",
  },
  {
    quote: "“Clean code, zero excuses, fast iterations. The blue Persona energy somehow still reads super professional.”",
    author: "Mock Collaborator B — Design Director",
    bg: "#1846ff",
    fg: "#fafcff",
  },
  {
    quote: "“Every edge state, mobile menu, and keyboard focus path was already finished on first review.”",
    author: "Mock Collaborator C — Staff Engineer",
    bg: "#23a8ff",
    fg: "#060913",
  },
];

export const SCOPE_TIERS = [
  {
    name: "Sprint Prototype",
    price: "$2,400",
    unit: "MOCK / 1–2 WEEKS",
    desc: "Rapid interactive prototype or landing page to prove a bold direction fast.",
    hours: 12,
    totalSquares: 16,
    bg: "#f2f4f8",
    fg: "#060913",
    border: "#060913",
    btnClass: "p5-btn--ink",
  },
  {
    name: "Full Product Build",
    price: "$6,800",
    unit: "MOCK / 4–6 WEEKS",
    desc: "Complete responsive web app with design system tokens, motion, and clean deployment.",
    hours: 28,
    totalSquares: 28,
    bg: "#1846ff",
    fg: "#fafcff",
    border: "#fafcff",
    btnClass: "p5-btn--paper",
  },
  {
    name: "Design System + 3D",
    price: "$4,500",
    unit: "MOCK / 3 WEEKS",
    desc: "Reusable UI kit, Liquid Glass overlays, component docs, and interactive 3D hero stage.",
    hours: 20,
    totalSquares: 24,
    bg: "#23a8ff",
    fg: "#060913",
    border: "#060913",
    btnClass: "p5-btn--ink",
  },
];
