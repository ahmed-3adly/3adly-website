import type { DeliveryStatus } from "../deliveries";

export const RESULTS = [
  { what: "Colors typed by hand on the phase three page", before: "1,733", after: "0. All 8,183 follow the system" },
  { what: "Versions of the main menu", before: "5", after: "1, on about 95 screens" },
  { what: "Screen width", before: "1536", after: "1440, on every screen" },
];

/** Contrast is measured against the color each one sits on. */
export const COLORS = [
  { name: "Ink", token: "--ink", use: "Words, icons, main buttons", contrast: "16.9 to 1" },
  { name: "Quiet ink", token: "--ink-2", use: "Notes and labels", contrast: "6.4 to 1" },
  { name: "Good", token: "--good", use: "The store has it", contrast: "6.5 to 1" },
  { name: "Problem", token: "--bad", use: "Someone has to act", contrast: "6.7 to 1" },
  { name: "Line", token: "--line", use: "Every border, one color" },
  { name: "Page", token: "--page", use: "Behind menus and panels" },
];

export const STATUSES: { status: DeliveryStatus; meaning: string }[] = [
  { status: "delivered", meaning: "The ring is closed. The store has it." },
  { status: "sending", meaning: "The ring turns while it travels." },
  { status: "refused", meaning: "The ring is open. The reason is one click away." },
  { status: "stopped", meaning: "The ring stops halfway. It did not finish the trip." },
  { status: "changed", meaning: "Almost closed. The store has an older version." },
  { status: "removed", meaning: "Closed and quiet. It left the store." },
];

/** The first one is the brand. The others show what one change does. */
export const BRANDS = ["Pink", "Lime", "Sky", "Amber"];
