import { at } from "./format";
import type { ServiceId } from "./services";

export type PayState = "Paid" | "Received" | "Refunded" | "Under review" | "Waiting";
export type DayName = "Today" | "Yesterday" | "Sunday";

export interface Payment {
  id: string;
  service: ServiceId;
  title: string;
  detail: string;
  /** Below zero when money leaves the wallet. */
  amount: number;
  day: DayName;
  time: number;
  state: PayState;
  problem?: string;
  /** For cash: the number to say at the shop. */
  code?: string;
}

/** Ways to put money in the wallet. An ended card stays in the list, so the student sees why it is off. */
export const METHODS = [
  { id: "card", name: "Card ending 4471", detail: "At once, no fee", isOff: false },
  { id: "phone", name: "Phone wallet", detail: "At once, you confirm on your phone", isOff: false },
  { id: "cash", name: "Cash with a code", detail: "Any payment shop, within 24 hours", isOff: false },
  { id: "family", name: "Ask my family", detail: "They get a link and pay for you", isOff: false },
  { id: "old", name: "Card ending 0093", detail: "This card ended in March", isOff: true },
];

export const DAYS: DayName[] = ["Today", "Yesterday", "Sunday"];
export const PROBLEMS = ["The amount is wrong", "I paid twice", "I did not get it", "This was not me"];

/** Balance before the first payment of the day. */
export const MORNING_BALANCE = 640;

export const TODAY: Payment[] = [
  { id: "t1", service: "buses", title: "Bus from El Maadi", detail: "Seat 14, 07:30", amount: -35, day: "Today", time: at(7, 12), state: "Paid" },
  { id: "t2", service: "bikes", title: "Bike ride", detail: "Main gate to Studios, 6 min", amount: -3, day: "Today", time: at(8, 53), state: "Paid" },
  { id: "t3", service: "dining", title: "Koshary Corner", detail: "Order 218", amount: -80, day: "Today", time: at(12, 24), state: "Paid" },
  { id: "t4", service: "wallet", title: "From Youssef", detail: "Half of the lunch", amount: 40, day: "Today", time: at(13, 5), state: "Received" },
  { id: "t5", service: "events", title: "Othello, student theatre", detail: "1 seat, 17:00", amount: -60, day: "Today", time: at(16, 34), state: "Paid" },
];

export const EARLIER: Payment[] = [
  { id: "y1", service: "buses", title: "Bus to El Maadi", detail: "Seat 3, 18:30", amount: -35, day: "Yesterday", time: at(18, 10), state: "Paid" },
  { id: "y2", service: "dining", title: "Fifth Cup", detail: "Order 176", amount: -55, day: "Yesterday", time: at(14, 20), state: "Paid" },
  { id: "y3", service: "wallet", title: "Top up", detail: "Card ending 4471", amount: 500, day: "Yesterday", time: at(9, 2), state: "Received" },
  { id: "s1", service: "bikes", title: "Bike ride", detail: "Library to Sports hall, 22 min", amount: -11, day: "Sunday", time: at(15, 40), state: "Refunded", problem: "The amount is wrong" },
  { id: "s2", service: "library", title: "Late book", detail: "2 days", amount: -10, day: "Sunday", time: at(11, 15), state: "Paid" },
];
