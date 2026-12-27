import type { CSSProperties } from "react";

export const GROSY_COLORS = {
  aubergine: "#3a1136",
  "aubergine-hover": "#532050",
  "aubergine-deep": "#2a0b27",
  "aubergine-soft": "#6b3a66",
  lemon: "#ffc93c",
  "lemon-deep": "#f2ae1c",
  "lemon-pale": "#ffe6a3",
  sprout: "#4fae6c",
  leaf: "#1f6b3f",
  tomato: "#b32d1a",
  ink: "#2a1028",
  muted: "#6b5569",
  shelf: "#f6f2f7",
  paper: "#fffdff",
  line: "#e2d9e4",
  outline: "#a58ba2",
  lilac: "#ebe1ee",
  "on-dark": "#ffffff",
  "on-dark-soft": "#e9dbe7",
  "mono-tile": "#1c1a1d",
  "mono-leaf": "#a9a2ab",
} as const;

export const grosyTheme = Object.fromEntries(
  Object.entries(GROSY_COLORS).map(([name, hex]) => [`--g-${name}`, hex]),
) as CSSProperties;
