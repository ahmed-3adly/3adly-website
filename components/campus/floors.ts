import { CLASSES, STUDY_ROOMS } from "./campusLife";
import { KITCHENS } from "./dining";
import { toClock } from "./format";
import { PEOPLE } from "./people";
import type { Place } from "./useCampus";

export type RoomKind = "room" | "toilet" | "stairs" | "lift" | "prayer" | "water" | "door";
type Cell = [name: string, share?: number, kind?: RoomKind];

export interface Room {
  name: string;
  kind: RoomKind;
  /** Corner and size on the floor plan. */
  box: [x: number, y: number, width: number, height: number];
  isTop: boolean;
}

/** A room and the floor it is on. */
export interface Stop { level: number; room: Room }

type Point = [x: number, y: number];

interface Floor { name: string; top: Cell[]; bottom: Cell[] }

export const FLOOR_PLAN = { width: 340, height: 236 };
const EDGE = 8;
const GAP = 4;
const ROOM_HEIGHT = 94;
const HALL_Y = FLOOR_PLAN.height / 2;
const SMALL_ROOM = 40;
/** The way starts after the door icon, so the line never runs over it. */
const DOOR_END = 30;

export const NEEDS: { kind: RoomKind; name: string }[] = [
  { kind: "toilet", name: "Toilets" },
  { kind: "lift", name: "Lift" },
  { kind: "stairs", name: "Stairs" },
  { kind: "prayer", name: "Prayer" },
  { kind: "water", name: "Water" },
];

const STAIRS: Cell = ["Stairs", 0, "stairs"];
const LIFT: Cell = ["Lift", 0, "lift"];
const TOILETS: Cell = ["Toilets", 0, "toilet"];
const WATER: Cell = ["Water", 0, "water"];
const PRAYER: Cell = ["Prayer room", 1, "prayer"];

/** Stairs come first on top and the lift first below, so they stand in the same place on every floor. */
export const FLOORS: Record<string, Floor[]> = {
  library: [
    { name: "Ground", top: [STAIRS, ["Reading hall", 3], ["Help desk", 1.2]], bottom: [LIFT, ["Computers", 2], ["New books", 1.4], WATER, TOILETS] },
    { name: "Floor 1", top: [STAIRS, ["Shelves A to F", 2.4], ["Quiet room 1", 1], TOILETS], bottom: [LIFT, ["Shelves G to M", 2.2], ["Group room 4", 1.4]] },
    { name: "Floor 2", top: [STAIRS, ["Shelves N to Z", 2], ["Maps and plans", 1.4]], bottom: [LIFT, ["Silent hall", 2.4], PRAYER, TOILETS] },
  ],
  studios: [
    { name: "Ground", top: [STAIRS, ["Model workshop", 2], ["Exhibition hall", 2]], bottom: [LIFT, ["Print shop", 1.4], ["Lecture hall", 2], TOILETS] },
    { name: "Floor 1", top: [STAIRS, ["D101", 1], ["D104", 1], ["D108", 1], TOILETS], bottom: [LIFT, ["D110", 1], ["D112", 1], ["D115", 1.4], WATER] },
    { name: "Floor 2", top: [STAIRS, ["D210", 1], ["D212", 1], ["D214", 1.4]], bottom: [LIFT, ["D218", 1.2], ["D220", 1], PRAYER, TOILETS] },
  ],
  labs: [
    { name: "Ground", top: [STAIRS, ["S004", 1], ["S012", 1.4], ["S016", 1], TOILETS], bottom: [LIFT, ["Robot hall", 2.2], ["S031", 1], WATER] },
    { name: "Floor 1", top: [STAIRS, ["S101", 1], ["S108", 1], ["S114", 1]], bottom: [LIFT, ["S120", 1.4], ["S140", 1.4], TOILETS] },
  ],
  food: [
    { name: "Ground", top: [STAIRS, ["Koshary Corner", 1], ["Hall Grill", 1], ["Fifth Cup", 1]], bottom: [LIFT, ["Tables", 2.6], WATER, TOILETS] },
    { name: "Floor 1", top: [STAIRS, ["Quiet tables", 2], ["Terrace", 1.6]], bottom: [LIFT, ["Meeting table", 1.6], PRAYER, TOILETS] },
  ],
  theatre: [
    { name: "Ground", top: [STAIRS, ["Stage", 1.4], ["Main hall", 2]], bottom: [LIFT, ["Tickets", 1], ["Lobby", 2], TOILETS] },
    { name: "Balcony", top: [STAIRS, ["Balcony seats", 3]], bottom: [LIFT, ["Light room", 1], ["Rehearsal room", 1.6], TOILETS] },
  ],
  sports: [
    { name: "Ground", top: [STAIRS, ["Pool", 2], ["Showers", 1], TOILETS], bottom: [LIFT, ["Main court", 2.4], ["Desk", 1], WATER] },
    { name: "Floor 1", top: [STAIRS, ["Gym", 2], ["Dance room", 1.4]], bottom: [LIFT, ["Squash", 1.2], ["Table tennis", 1.6], TOILETS] },
  ],
  clinic: [{ name: "Ground", top: [["Waiting room", 1.4], ["Doctor 1", 1], ["Doctor 2", 1]], bottom: [["Desk", 1], ["Pharmacy", 1.2], ["Quiet talk", 1], WATER, TOILETS] }],
  gate: [{ name: "Ground", top: [["Office 1", 1], ["Office 2", 1], ["Office 4", 1], TOILETS], bottom: [["Bus hall", 2.4], ["Security", 1.3], PRAYER, WATER] }],
};

/** Sample: one lift is under repair, because a map that hides this sends people to a closed door. */
export const BROKEN: Record<string, { kind: RoomKind; until: string; help: string }> = { labs: { kind: "lift", until: "Sunday", help: "The desk in S004 can open the service lift." } };

export const getFloors = (buildingId: string) => FLOORS[buildingId] ?? FLOORS.library;

function toRow(cells: Cell[], isTop: boolean): Room[] {
  const shares = cells.reduce((sum, [, share = 1]) => sum + share, 0);
  const small = cells.filter(([, share = 1]) => share === 0).length;
  const free = FLOOR_PLAN.width - EDGE * 2 - GAP * (cells.length - 1) - small * SMALL_ROOM;
  let x = EDGE;
  return cells.map(([name, share = 1, kind = "room"]) => {
    const width = share === 0 ? SMALL_ROOM : (free * share) / shares;
    const room: Room = { name, kind, box: [x, isTop ? EDGE : FLOOR_PLAN.height - EDGE - ROOM_HEIGHT, width, ROOM_HEIGHT], isTop };
    x += width + GAP;
    return room;
  });
}

export const getRooms = ({ top, bottom }: Floor) => [...toRow(top, true), ...toRow(bottom, false)];

export function findRoom(buildingId: string, name: string) {
  const level = getFloors(buildingId).findIndex((floor) => getRooms(floor).some((room) => room.name === name));
  return level < 0 ? undefined : { level, room: getRooms(getFloors(buildingId)[level]).find((room) => room.name === name) as Room };
}

/** The nearest one: this floor first, then the closest other floor. */
export function findNearest(buildingId: string, kind: RoomKind, near: number): Stop | undefined {
  return getFloors(buildingId)
    .flatMap((floor, level) => getRooms(floor).filter((room) => room.kind === kind).map((room) => ({ level, room })))
    .toSorted((a, b) => Math.abs(a.level - near) - Math.abs(b.level - near))[0];
}

export const MAIN_DOOR: Stop = { level: 0, room: { name: "Main door", kind: "door", box: [0, HALL_Y, DOOR_END, 0], isTop: true } };

export const isSameStop = (a: Stop, b: Stop) => a.level === b.level && a.room.name === b.room.name;

/** The class the student is in or just left, when it was in this building. */
export function getClassStop(buildingId: string, positionId: string, now: number): Stop | undefined {
  const last = CLASSES.filter(({ start }) => start <= now).at(-1);
  return last && positionId === buildingId && last.buildingId === buildingId ? findRoom(buildingId, last.room) : undefined;
}

function toDoor({ kind, box: [x, y, width, height], isTop }: Room): Point {
  if (kind === "door") return [DOOR_END, HALL_Y];
  return [x + width / 2, isTop ? y + height - 10 : y + 10];
}

function toLine(from: Room, to: Room): Point[] {
  const start = toDoor(from);
  const end = toDoor(to);
  return [start, [start[0], HALL_Y], [end[0], HALL_Y], end];
}

/** The part of the way on this floor. Between two floors it goes over the stairs or the lift. */
export function getFloorWay(rooms: Room[], level: number, from: Stop, to: Stop, isStepFree: boolean): Point[] | null {
  if (from.level === to.level) return level === from.level ? toLine(from.room, to.room) : null;
  const change = rooms.find(({ kind }) => kind === (isStepFree ? "lift" : "stairs"));
  if (!change) return null;
  if (level === from.level) return toLine(from.room, change);
  return level === to.level ? toLine(change, to.room) : null;
}

export interface RoomInfo { detail: string; action?: string; place?: Place }

/** What another service knows about this room. */
export function getRoomInfo(buildingId: string, name: string, now: number): RoomInfo {
  if (name === MAIN_DOOR.room.name) return { detail: "The way in and out" };
  const broken = BROKEN[buildingId];
  if (broken && NEEDS.find(({ kind }) => kind === broken.kind)?.name === name) return { detail: `Under repair until ${broken.until}. ${broken.help}` };
  const lesson = CLASSES.find(({ room }) => room === name);
  if (lesson) return { detail: `${lesson.name}, ${toClock(lesson.start)} to ${toClock(lesson.end)}`, action: "Open the course", place: { view: "course", id: lesson.id } };
  const person = PEOPLE.find((item) => item.buildingId === buildingId && item.room === name);
  if (person) return { detail: `${person.name}. ${person.hours}`, action: "Open the contact", place: { view: "person", id: person.id } };
  const study = STUDY_ROOMS.find((item) => item.name === name);
  if (study) return { detail: `${study.about}. Book one hour`, action: "See free times", place: { view: "library" } };
  const kitchen = KITCHENS.find((item) => item.name === name);
  if (kitchen) return { detail: `Order now, ready ${toClock(now + kitchen.wait)}`, action: "See the menu", place: { view: "kitchen", id: kitchen.id } };
  return { detail: "Open now" };
}
