import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

/**
 * ReputAI theme — neutral spine, white canvas, one calm "clinical blue" accent.
 *
 * Fonts are loaded with next/font in src/app/layout.tsx and exposed as
 * --font-lato / --font-candal on <html>; the tokens below just point at them.
 *
 * Rebuild after editing:  npx astryx theme build src/theme/reputai.theme.ts -o src/theme/reputai.css
 */
const SANS_FALLBACKS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const reputaiTheme = defineTheme({
  name: "reputai",
  extends: neutralTheme,
  tokens: {
    // Typography — Lato everywhere it's read; Candal is reserved for the brand mark / display.
    "--font-family-body": `var(--font-lato), Lato, ${SANS_FALLBACKS}`,
    "--font-family-heading": `var(--font-lato), Lato, ${SANS_FALLBACKS}`,

    // White canvas by default. Muted is a barely-cool tint so grouped areas still read.
    "--color-background-body": ["#ffffff", "#14171c"],
    "--color-background-surface": ["#ffffff", "#1c2027"],
    "--color-background-card": ["#ffffff", "#1a1d23"],
    "--color-background-popover": ["#ffffff", "#1c2027"],
    "--color-background-muted": ["#f6f8fb", "#1a1d23"],

    // Softer ink: slate instead of pure black is easier on the eyes over long sessions.
    "--color-text-primary": ["#1b2330", "#f3f5f8"],
    "--color-text-secondary": ["#5b6676", "#a7b0bd"],
    "--color-icon-primary": ["#1b2330", "#f3f5f8"],
    "--color-icon-secondary": ["#5b6676", "#a7b0bd"],

    // Trust accent — a calm clinical blue (white text contrast ≈ 6.6:1).
    "--color-accent": ["#1a5fb4", "#7fb0ff"],
    "--color-accent-muted": ["#eaf2fc", "#1d2b40"],
    "--color-text-accent": ["#1a5fb4", "#9cc2ff"],
    "--color-icon-accent": ["#1a5fb4", "#9cc2ff"],
    "--color-on-accent": ["#ffffff", "#0f1722"],
  },
});
