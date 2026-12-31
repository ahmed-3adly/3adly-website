import { at } from "./format";

export interface Stop {
  id: string;
  name: string;
  area: string;
  /** Minutes on the bus to the campus. */
  ride: number;
}

export interface Bus {
  id: string;
  stopId: string;
  isHome: boolean;
  time: number;
  seats: number;
}

export const SEAT_PRICE = 35;
export const CANCEL_LIMIT = 10;
export const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu"] as const;
export type WeekDay = (typeof DAYS_OF_WEEK)[number];
export const TODAY_NAME: WeekDay = "Thu";

export const STOPS: Stop[] = [
  { id: "maadi", name: "Sakanat El Maadi", area: "Maadi, metro line 1", ride: 50 },
  { id: "nasr", name: "Abbas El Akkad", area: "Nasr City", ride: 40 },
  { id: "korba", name: "El Korba", area: "Heliopolis", ride: 45 },
  { id: "dokki", name: "Dokki", area: "Giza, metro line 2", ride: 65 },
  { id: "helwan", name: "Helwan", area: "Helwan, metro line 1", ride: 75 },
  { id: "october", name: "El Hosary Square", area: "6th of October", ride: 90 },
];

const TO_CAMPUS = [at(6, 45), at(7, 30), at(8, 15), at(9, 30), at(11, 0), at(13, 0)];
const TO_HOME = [at(13, 30), at(15, 0), at(16, 15), at(17, 30), at(18, 30), at(20, 0)];
const SEATS = [4, 12, 0, 21, 28, 9, 2, 17];

export const getStop = (id: string | null) => STOPS.find((stop) => stop.id === id) ?? STOPS[0];

/** Every stop and day gets its own seats, so the sample does not look copied. */
export function getBuses(stopId: string, isHome: boolean, day: WeekDay): Bus[] {
  const shift = STOPS.findIndex(({ id }) => id === stopId) + DAYS_OF_WEEK.indexOf(day) - DAYS_OF_WEEK.indexOf(TODAY_NAME);
  return (isHome ? TO_HOME : TO_CAMPUS).map((time, index) => ({ id: `${stopId}-${day}-${time}`, stopId, isHome, time, seats: SEATS[(index + shift + SEATS.length) % SEATS.length] }));
}

/** The last two stops are shared by all lines. */
const RING_ROAD_PART = 0.55;
const GATE_ROAD_PART = 0.85;

/** Every stop of one bus with its time. */
export function getLine({ stopId, isHome, time }: Bus) {
  const { name, ride } = getStop(stopId);
  const stops = [{ name, part: 0 }, { name: "Ring Road", part: RING_ROAD_PART }, { name: "90th Street", part: GATE_ROAD_PART }, { name: "Main gate", part: 1 }];
  return stops.map((stop) => ({ name: stop.name, time: time + Math.round(ride * (isHome ? 1 - stop.part : stop.part)) })).toSorted((a, b) => a.time - b.time);
}
