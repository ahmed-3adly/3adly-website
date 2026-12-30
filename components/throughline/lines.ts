/** A route that money takes through the sources. It keeps its colour on every screen. */
export const LINES = [
  { id: "cards", name: "Online cards" },
  { id: "app", name: "App wallet" },
  { id: "invoices", name: "Invoices" },
  { id: "shop", name: "Shop sales" },
] as const;

export type Line = (typeof LINES)[number];
export type LineId = Line["id"];
/** "unknown" is money that nothing explains yet. No line at all means it has no place on the map. */
export type LineKey = LineId | "unknown";

export const getLineColor = (key?: LineKey) => {
  if (!key) return "var(--tl-edge)";
  return key === "unknown" ? "var(--tl-stuck)" : `var(--tl-${key})`;
};
