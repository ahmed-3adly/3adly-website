import { Bell, CalendarDays, Clock, Handshake, Map, Mic, Rocket, Star, Users, type LucideIcon } from "lucide-react";

import type { Summit } from "../useSummit";

const ICON_SIZE = 19;
const LINKS: { name: string; icon: LucideIcon; list: "all" | "mine" }[] = [
  { name: "Sessions", icon: Clock, list: "all" },
  { name: "My Agenda", icon: CalendarDays, list: "mine" },
];
const OTHERS: { name: string; icon: LucideIcon; detail: string }[] = [
  { name: "Members", icon: Users, detail: "Profiles, with private contact details" },
  { name: "Speakers", icon: Mic, detail: "Bio, links and sessions" },
  { name: "Startups", icon: Rocket, detail: "Who is here and what they build" },
  { name: "Sponsors and partners", icon: Handshake, detail: "A page for each one" },
  { name: "Event map", icon: Map, detail: "Find the stage" },
  { name: "Favorites", icon: Star, detail: "People and companies you saved" },
  { name: "Notifications", icon: Bell, detail: "Your sessions and news" },
];

export function MenuScreen({ summit }: { summit: Summit }) {
  return (
    <div className="ru-menu">
      <ul>{LINKS.map(({ name, icon: Icon, list }) => <li key={name}><button type="button" onClick={() => summit.openList(list)}><Icon size={ICON_SIZE} aria-hidden="true" />{name}</button></li>)}</ul>
      <h5>Also in the real app</h5>
      <ul>{OTHERS.map(({ name, icon: Icon, detail }) => <li key={name}><Icon size={ICON_SIZE} aria-hidden="true" /><span>{name}<small>{detail}</small></span></li>)}</ul>
    </div>
  );
}
