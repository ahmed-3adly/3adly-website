import type { ServiceId } from "../services";

export type SetupStep = "welcome" | "group" | "stop" | "pins" | "updates";

export const QUESTIONS: SetupStep[] = ["group", "stop", "pins", "updates"];
export const MOST_PINS = 4;

/** The four groups the app was made for. New students get their own first page. */
export const GROUPS: { id: string; name: string; detail: string; pins: ServiceId[] }[] = [
  { id: "new", name: "New student", detail: "My first year here", pins: ["first", "map", "people", "courses"] },
  { id: "student", name: "Student", detail: "I know my way around", pins: ["map", "library", "people", "clinic"] },
  { id: "staff", name: "Faculty or staff", detail: "I teach or work here", pins: ["people", "map", "dining", "library"] },
  { id: "alumni", name: "Alumni", detail: "I studied here", pins: ["events", "library", "map", "people"] },
];

/** Money and clinic messages are not in the list: you always asked for those yourself. */
export const MESSAGES: { service: ServiceId; name: string; example: string }[] = [
  { service: "buses", name: "My bus", example: "Your bus leaves in 20 min" },
  { service: "dining", name: "My food", example: "Order 218 is ready" },
  { service: "courses", name: "Work to hand in", example: "Section model, tomorrow 12:00" },
  { service: "events", name: "Events I saved", example: "Othello starts in 30 min" },
  { service: "library", name: "Books and rooms", example: "Your book is due tomorrow" },
];
