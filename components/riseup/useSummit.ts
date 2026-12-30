import { useState } from "react";

import { getSession, SESSIONS, type DayId, type Session, type StageId } from "./sessions";

export type ScreenId = "home" | "sessions" | "details" | "seat" | "menu";
export type ListId = "all" | "mine";
/** "shown" is open from the start, so it must not take the focus away from the page. */
export type SheetState = "closed" | "shown" | "opened";

export interface Filters {
  stages: StageId[];
  /** Start hour of each two-hour block. */
  blocks: number[];
  isFreeOnly: boolean;
}

export interface Start {
  screen: ScreenId;
  sessionId: string;
  sheet: SheetState;
  day: DayId;
}

export const BLOCK_HOURS = 2;
const HOUR = 60;
const TABS: ScreenId[] = ["home", "sessions", "menu"];
const NO_FILTERS: Filters = { stages: [], blocks: [], isFreeOnly: false };
const FIRST_MINE = ["empire", "graphic"];

const isOverlapping = (a: Session, b: Session) => a.id !== b.id && a.day === b.day && a.start < b.end && b.start < a.end;
export const isInBlock = ({ start }: Session, block: number) => start >= block * HOUR && start < (block + BLOCK_HOURS) * HOUR;
export const toToggled = <T,>(items: T[], item: T) => (items.includes(item) ? items.filter((other) => other !== item) : [...items, item]);

export function useSummit(first: Start) {
  const [trail, setTrail] = useState<ScreenId[]>([first.screen]);
  const [sessionId, setSessionId] = useState(first.sessionId);
  const [list, setList] = useState<ListId>("all");
  const [view, setView] = useState<"list" | "timeline">("list");
  const [day, setDay] = useState<DayId>(first.day);
  const [filters, setFilters] = useState(NO_FILTERS);
  const [sheet, setSheet] = useState(first.sheet);
  const [mineIds, setMineIds] = useState(FIRST_MINE);
  const screen = trail[trail.length - 1];
  const isMine = (id: string) => mineIds.includes(id);
  const getClash = (session: Session) => SESSIONS.find((other) => isMine(other.id) && isOverlapping(session, other));

  const isMatch = (session: Session) =>
    (filters.stages.length === 0 || filters.stages.includes(session.stage)) &&
    (filters.blocks.length === 0 || filters.blocks.some((block) => isInBlock(session, block))) &&
    (!filters.isFreeOnly || isMine(session.id) || !getClash(session));
  const daySessions = SESSIONS.filter((session) => session.day === day);

  return {
    screen, list, view, day, filters, sheet, isMine, getClash, daySessions,
    session: getSession(sessionId),
    matches: daySessions.filter(isMatch),
    mine: daySessions.filter(({ id }) => isMine(id)),
    filterCount: filters.stages.length + filters.blocks.length + Number(filters.isFreeOnly),
    setList, setView, setDay, setFilters, setSheet,
    clearFilters: () => setFilters(NO_FILTERS),
    tab: trail.findLast((id) => TABS.includes(id)) ?? "sessions",
    /** A circle loses one seat when this person books it. */
    getSeatsLeft: ({ id, seats = 0 }: Session) => seats - (isMine(id) ? 1 : 0),
    toggleMine: (id: string) => setMineIds(toToggled(mineIds, id)),
    swapMine: (outId: string, inId: string) => setMineIds([...mineIds.filter((id) => id !== outId && id !== inId), inId]),
    openTab: (id: ScreenId) => setTrail([id]),
    openList: (next: ListId) => { setList(next); setTrail(["sessions"]); },
    openSession: (id: string) => { setSessionId(id); setTrail([...trail, "details"]); },
    openSeat: () => setTrail([...trail, "seat"]),
    goBack: () => setTrail(trail.length > 1 ? trail.slice(0, -1) : ["sessions"]),
  };
}

export type Summit = ReturnType<typeof useSummit>;
