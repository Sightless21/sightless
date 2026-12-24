import localFont from "next/font/local";

/**
 * Persona 5 Royal-inspired local font stack.
 * All four faces are bundled by next/font/local and exposed as CSS variables
 * on <html> from app/layout.tsx.
 */

/** Irregular ransom-note menu face — headlines, brand, nav accents. */
export const p5Menu = localFont({
  src: "./fonts/persona5-menu.ttf",
  variable: "--font-p5-menu",
  display: "swap",
  weight: "400",
  style: "normal",
  fallback: ["Arial Black", "Impact", "sans-serif"],
});

/** Bold playful sans — labels, buttons, badges, ticker, section eyebrows. */
export const p5Hatty = localFont({
  src: "./fonts/p5-hatty.ttf",
  variable: "--font-p5-hatty",
  display: "swap",
  weight: "400",
  style: "normal",
  fallback: ["Arial Black", "Impact", "sans-serif"],
});

/** Heavy geometric ultra-bold — huge numerals, stats and display accents. */
export const markinUltra = localFont({
  src: "./fonts/markin-ultrabold.ttf",
  variable: "--font-markin",
  display: "swap",
  weight: "400",
  style: "normal",
  fallback: ["Arial Black", "Impact", "sans-serif"],
});

/** Bold italic dialogue face — body copy and descriptions. */
export const arialBoldItalic = localFont({
  src: "./fonts/arial-bold-italic.ttf",
  variable: "--font-arial-bi",
  display: "swap",
  weight: "400",
  style: "normal",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

export const p5FontVariables = [
  p5Menu.variable,
  p5Hatty.variable,
  markinUltra.variable,
  arialBoldItalic.variable,
].join(" ");
