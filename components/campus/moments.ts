import { at } from "./format";
import type { ServiceId } from "./services";

export type MomentId = "bus" | "class" | "lunch" | "event" | "home";

export interface Moment {
  id: MomentId;
  time: number;
  name: string;
  service: ServiceId;
  /** The building the student is in or arrives at. */
  buildingId: string;
}

/** Five points in one student's Thursday. The page and the phone share them. */
export const MOMENTS: Moment[] = [
  { id: "bus", time: at(7, 10), name: "Getting to campus", service: "buses", buildingId: "gate" },
  { id: "class", time: at(8, 45), name: "Late for class", service: "bikes", buildingId: "gate" },
  { id: "lunch", time: at(12, 15), name: "Lunch break", service: "dining", buildingId: "studios" },
  { id: "event", time: at(16, 30), name: "Evening plan", service: "events", buildingId: "studios" },
  { id: "home", time: at(18, 20), name: "Going home", service: "buses", buildingId: "theatre" },
];

export const getMoment = (id: MomentId) => MOMENTS.find((moment) => moment.id === id) ?? MOMENTS[0];
export const HOME_STOP = "maadi";
export const USUAL = { dishId: "koshary", picks: { Size: ["Medium"], Chili: ["A little"], "On top": ["Fried onion"] } };
