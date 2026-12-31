import { Briefcase, Drama, type LucideIcon, Mic, PartyPopper } from "lucide-react";

import type { CampusEvent, EventKind } from "./events";
import { Photo } from "./Photo";

const ICONS: Record<EventKind, LucideIcon> = { Theatre: Drama, Talk: Mic, Club: PartyPopper, Career: Briefcase };

export function EventPhoto({ event, shape }: { event: CampusEvent; shape?: "wide" }) {
  const Icon = ICONS[event.kind];
  return <Photo src={event.photo} shape={shape}><Icon size={28} strokeWidth={1.5} /></Photo>;
}
