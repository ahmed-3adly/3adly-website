import type { CSSProperties } from "react";

const LIGHT = {
  "--tl-bg": "#fbfcfb",
  "--tl-wash": "#eff2f0",
  "--tl-rule": "#e3e7e4",
  "--tl-line": "#c6cdc8",
  "--tl-edge": "#87908b",
  "--tl-ink": "#161a18",
  "--tl-ink-2": "#535e58",
  "--tl-pick": "#fff0b8",
  "--tl-stuck": "#b92a1c",
  "--tl-stuck-soft": "#fbe8e5",
  "--tl-cards": "#2458c6",
  "--tl-app": "#de6a2c",
  "--tl-invoices": "#18a08f",
  "--tl-shop": "#7c3870",
};

const DARK: typeof LIGHT = {
  "--tl-bg": "#151817",
  "--tl-wash": "#212624",
  "--tl-rule": "#2a302e",
  "--tl-line": "#444d49",
  "--tl-edge": "#7c8681",
  "--tl-ink": "#f1f4f2",
  "--tl-ink-2": "#a9b2ad",
  "--tl-pick": "#3b330f",
  "--tl-stuck": "#ff8f7d",
  "--tl-stuck-soft": "#3b1f1a",
  "--tl-cards": "#5c8df0",
  "--tl-app": "#d9713b",
  "--tl-invoices": "#35b3a2",
  "--tl-shop": "#a85c99",
};

export const THEMES = {
  light: { ...LIGHT, colorScheme: "light" } as CSSProperties,
  dark: { ...DARK, colorScheme: "dark" } as CSSProperties,
};

export type Theme = keyof typeof THEMES;
