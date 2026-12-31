import { at } from "./format";

export type EventKind = "Theatre" | "Talk" | "Club" | "Career";

export interface CampusEvent {
  id: string;
  name: string;
  kind: EventKind;
  by: string;
  day: string;
  isToday: boolean;
  /** Day of April, for the calendar of the phone. */
  date: number;
  start: number;
  end: number;
  buildingId: string;
  price: number;
  seats: number;
  about: string;
  language: string;
  /** Friends who are going. */
  friends: string[];
  contactId: string;
  photo?: string;
}

/** In the sample, two people are already waiting. */
export const PLACE_IN_LINE = 3;
export const EVENT_KINDS: EventKind[] = ["Theatre", "Talk", "Club", "Career"];

export const EVENTS: CampusEvent[] = [
  { id: "othello", photo: "/work/campus/photos/othello.webp", name: "Othello", kind: "Theatre", by: "Student theatre", day: "Today", isToday: true, date: 23, start: at(17), end: at(18, 20), buildingId: "theatre", price: 60, seats: 23, language: "Arabic, English text", friends: ["Nour Hany", "Omar Zaki"], contactId: "yasmin", about: "Shakespeare’s play in Arabic, with English text on the wall. 80 minutes, no break." },
  { id: "robots", photo: "/work/campus/photos/robots.webp", name: "Robot demo day", kind: "Club", by: "Robotics club", day: "Today", isToday: true, date: 23, start: at(14), end: at(15, 30), buildingId: "labs", price: 0, seats: 40, language: "Arabic and English", friends: ["Youssef Tarek"], contactId: "bassem", about: "Six teams show the robots they built this term. You can drive two of them." },
  { id: "abroad", photo: "/work/campus/photos/abroad.webp", name: "Study abroad fair", kind: "Career", by: "International office", day: "Sunday", isToday: false, date: 26, start: at(11), end: at(14), buildingId: "food", price: 0, seats: 120, language: "English", friends: [], contactId: "farida", about: "Meet students who came back this year and ask about cost, courses and visas." },
  { id: "earth", photo: "/work/campus/photos/earth.webp", name: "Building with earth", kind: "Talk", by: "School of architecture", day: "Monday", isToday: false, date: 27, start: at(13), end: at(14), buildingId: "studios", price: 0, seats: 8, language: "English", friends: ["Malak Saeed"], contactId: "hala", about: "How mud brick stays cool in summer, with samples you can touch." },
  { id: "mic", photo: "/work/campus/photos/mic.webp", name: "Open mic night", kind: "Club", by: "Music club", day: "Tuesday", isToday: false, date: 28, start: at(18), end: at(20), buildingId: "theatre", price: 30, seats: 64, language: "Any language", friends: ["Nour Hany", "Malak Saeed", "Omar Zaki"], contactId: "ghada", about: "Five minutes each. Send your name at the door before 17:45." },
  { id: "folio", photo: "/work/campus/photos/folio.webp", name: "Portfolio review", kind: "Career", by: "Career center", day: "Wednesday", isToday: false, date: 29, start: at(12), end: at(15), buildingId: "library", price: 0, seats: 0, language: "Arabic and English", friends: [], contactId: "yasmin", about: "Twenty minutes with a working designer. Bring three projects." },
];

export const getEvent = (id: string) => EVENTS.find((event) => event.id === id) ?? EVENTS[0];
