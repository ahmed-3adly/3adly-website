import { BookOpen, Bike, Bus, HeartPulse, Library, type LucideIcon, Map, Pin, Sprout, Ticket, UsersRound, UtensilsCrossed, Wallet } from "lucide-react";

export type ServiceId = "wallet" | "buses" | "dining" | "bikes" | "events" | "courses" | "library" | "map" | "people" | "first" | "clinic" | "pins";

export interface Service {
  id: ServiceId;
  name: string;
  icon: LucideIcon;
  /** Words a student may type when looking for this service. */
  words: string;
}

export const SERVICES: Service[] = [
  { id: "buses", name: "Buses", icon: Bus, words: "bus transport seat stop home route" },
  { id: "dining", name: "Dining", icon: UtensilsCrossed, words: "food lunch coffee eat restaurant menu" },
  { id: "bikes", name: "Bikes", icon: Bike, words: "bike ride cycle station" },
  { id: "courses", name: "Courses", icon: BookOpen, words: "class lecture assignment homework due" },
  { id: "events", name: "Events", icon: Ticket, words: "event club talk theatre fair" },
  { id: "library", name: "Library", icon: Library, words: "book loan study room renew" },
  { id: "map", name: "Map", icon: Map, words: "map building where walk navigation" },
  { id: "people", name: "People", icon: UsersRound, words: "directory professor office email phone" },
  { id: "first", name: "First year", icon: Sprout, words: "first year new student steps" },
  { id: "clinic", name: "Clinic", icon: HeartPulse, words: "clinic doctor health visit sick" },
  { id: "pins", name: "Shortcuts", icon: Pin, words: "shortcut pin today" },
  { id: "wallet", name: "Wallet", icon: Wallet, words: "wallet money pay balance top up send friend" },
];

export const getService = (id: ServiceId) => SERVICES.find((service) => service.id === id) ?? SERVICES[0];
export const STUDENT = { name: "Laila Mansour", short: "Laila", faculty: "Architecture, year 2", number: "2400318" };
