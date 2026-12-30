import { CalendarDays, Clock, Menu } from "lucide-react";

import { SessionCard } from "../SessionCard";
import { getSession } from "../sessions";
import type { Summit } from "../useSummit";
import { HomeHeader } from "./HomeHeader";

const UPCOMING = ["empire", "storytelling", "fintech"].map(getSession);
const ICON_SIZE = 22;

export function HomeScreen({ summit }: { summit: Summit }) {
  return (
    <>
      <HomeHeader />
      <h4 className="ru-title">Quick links</h4>
      <ul className="ru-quick">
        <li><button type="button" onClick={() => summit.openList("mine")}><CalendarDays size={ICON_SIZE} aria-hidden="true" />My Agenda</button></li>
        <li><button type="button" onClick={() => summit.openList("all")}><Clock size={ICON_SIZE} aria-hidden="true" />Sessions</button></li>
        <li><button type="button" onClick={() => summit.openTab("menu")}><Menu size={ICON_SIZE} aria-hidden="true" />Menu</button></li>
      </ul>
      <h4 className="ru-title">Upcoming</h4>
      <div className="ru-list">{UPCOMING.map((session) => <SessionCard key={session.id} session={session} summit={summit} />)}</div>
    </>
  );
}
