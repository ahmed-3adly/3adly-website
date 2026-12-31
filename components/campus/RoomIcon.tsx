import { ArrowUpDown, Droplet, type LucideIcon, MoonStar, Toilet } from "lucide-react";

import type { RoomKind } from "./floors";

const ICONS: Partial<Record<RoomKind, LucideIcon>> = { toilet: Toilet, lift: ArrowUpDown, prayer: MoonStar, water: Droplet };

export function RoomIcon({ kind, size = 18 }: { kind: RoomKind; size?: number }) {
  const Icon = ICONS[kind];
  if (Icon) return <Icon size={size} aria-hidden="true" />;
  if (kind === "stairs") return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 20h5v-5h5v-5h5V5h3" /></svg>;
  return null;
}
