import { CANCEL_LIMIT } from "./buses";
import type { ServiceId } from "./services";

/** The house rules of every service. The screens read these numbers, and the case study shows them. */
export const BIKE_MINIMUM = 30;
export const LONGEST_RIDE_HOURS = 2;
export const ORDER_KEPT = 60;
export const START_COOKING = 2;
/** Event money comes back until the doors open. */
export const DOORS_OPEN = 20;
export const ROOM_GRACE = 15;
export const VISIT_CANCEL_HOURS = 2;
export const VISIT_LATE = 10;

export interface ServiceRule {
  service: ServiceId;
  problem: string;
  rule: string;
}

export const SERVICE_RULES: ServiceRule[] = [
  { service: "buses", problem: "The bus is full, but some people never come.", rule: `Join the line for free. If somebody cancels, up to ${CANCEL_LIMIT} minutes before, the seat goes to the next person.` },
  { service: "bikes", problem: "A ride ends, and the wallet is empty.", rule: `You need ${BIKE_MINIMUM} EGP to unlock, the price of one hour. The longest ride is ${LONGEST_RIDE_HOURS} hours.` },
  { service: "dining", problem: "The kitchen cooks, and the student changes their mind.", rule: `Cancel for free until the cooking starts. The counter keeps the food for ${ORDER_KEPT} minutes.` },
  { service: "wallet", problem: "The phone is lost, or somebody else has the code.", rule: "Freeze the wallet and nothing can be paid. Money can still come in." },
  { service: "events", problem: "Everybody says yes, and the hall is half empty.", rule: `Say going or maybe. Your phone calendar reminds you, and a seat you give back ${DOORS_OPEN} minutes before goes to the next person.` },
  { service: "library", problem: "A room is booked, and nobody is inside.", rule: `Come within ${ROOM_GRACE} minutes, or the room opens for others. A book that somebody waits for cannot be renewed.` },
  { service: "clinic", problem: "The student misses class, and the teacher asks why.", rule: "The teacher can see that there is a visit. The reason stays in the clinic." },
  { service: "map", problem: "The lift is broken, and somebody needs it.", rule: "The floor plan says so before you walk there, and shows who can help." },
];
