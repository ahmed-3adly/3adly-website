import type { CSSProperties } from "react";

/** Copied from the live website's tokens. */
export const alkouponTheme = {
  "--ak-sun": "oklch(88.5% 0.155 92)",
  "--ak-cream": "oklch(98.5% 0.018 92)",
  "--ak-white": "oklch(99.4% 0.006 90)",
  "--ak-ink": "oklch(20.5% 0.02 300)",
  "--ak-ink-2": "oklch(40% 0.014 300)",
  "--ak-muted": "oklch(50% 0.012 300)",
  "--ak-coral": "oklch(65% 0.19 25)",
  "--ak-coral-ink": "oklch(52% 0.19 26)",
  "--ak-coral-deep": "oklch(45% 0.18 26)",
  "--ak-mint": "oklch(90% 0.07 160)",
  "--ak-ok": "oklch(45% 0.12 155)",
  "--ak-radius-sm": "12px",
  "--ak-radius-md": "18px",
  "--ak-radius-lg": "24px",
  "--ak-radius-pill": "999px",
  "--ak-tap": "44px",
} as CSSProperties;

export const PALETTE = [
  { name: "Sun", role: "The stage", token: "--ak-sun" },
  { name: "Ink", role: "Text and outlines", token: "--ak-ink" },
  { name: "Cream", role: "Page background", token: "--ak-cream" },
  { name: "Coral", role: "The mascot", token: "--ak-coral" },
  { name: "Coral ink", role: "Buttons and savings", token: "--ak-coral-ink" },
  { name: "Deep coral", role: "Pressed and hover", token: "--ak-coral-deep" },
  { name: "Mint", role: "Good news", token: "--ak-mint" },
  { name: "Green", role: "Checked dates", token: "--ak-ok" },
];

export const SPACES = [4, 8, 12, 16, 20, 28];

export const RADII = [
  { name: "Small", token: "--ak-radius-sm", value: "12 px", use: "Logos" },
  { name: "Medium", token: "--ak-radius-md", value: "18 px", use: "Code box" },
  { name: "Large", token: "--ak-radius-lg", value: "24 px", use: "Cards" },
  { name: "Pill", token: "--ak-radius-pill", value: "fully round", use: "Buttons" },
];
