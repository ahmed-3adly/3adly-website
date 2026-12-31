import { at } from "./format";
import type { Place } from "./useCampus";

/** The small services: each one is a list with one job. */
export const CLASSES = [
  { id: "studio", name: "Design studio 3", start: at(9), end: at(11, 50), room: "D214", buildingId: "studios", teacher: "Dr. Hala Fawzy" },
  { id: "physics", name: "Building physics", start: at(13, 30), end: at(14, 45), room: "S012", buildingId: "labs", teacher: "Dr. Karim Adel" },
  { id: "history", name: "History of Cairo", start: at(15), end: at(16, 15), room: "D108", buildingId: "studios", teacher: "Dr. Mona Shafik" },
];

export const TASKS = [
  { id: "model", classId: "studio", name: "Section model, 1 to 50", course: "Design studio 3", due: "Tomorrow, 12:00", isSoon: true },
  { id: "heat", classId: "physics", name: "Heat loss exercise", course: "Building physics", due: "Sunday, 23:59", isSoon: false },
  { id: "essay", classId: "history", name: "Essay: one street, two centuries", course: "History of Cairo", due: "28 April", isSoon: false },
];

export const PAPERS = [
  { id: "enrolled", name: "Proof of study", detail: "Ready in 1 day, office 1" },
  { id: "marks", name: "List of marks", detail: "Ready in 3 days, office 1" },
];

/** What the student has finished so far. */
export const PROGRESS = { credits: 58, allCredits: 160, average: "3.4", advisorId: "hala" };

export const FRIENDS = ["Youssef Tarek", "Nour Hany", "Malak Saeed", "Omar Zaki"];

export const LOANS = [
  { id: "earth", name: "Architecture for the Poor", by: "Hassan Fathy", due: "Due tomorrow", isSoon: true },
  { id: "space", name: "The Poetics of Space", by: "Gaston Bachelard", due: "Due in 9 days", isSoon: false, isWanted: true },
];

export const STUDY_ROOMS = [
  { id: "r1", name: "Quiet room 1", about: "2 people", times: ["13:00", "15:00", "19:00"] },
  { id: "r4", name: "Group room 4", about: "6 people, screen", times: ["16:30", "18:30"] },
];

export const VISIT_REASONS = ["Feeling sick", "Injury", "Talk to someone", "Papers"] as const;
export const VISIT_TIMES = ["13:15", "14:00", "15:30", "16:15"];

export const FIRST_STEPS: { id: string; name: string; detail: string; action: string; place: Place }[] = [
  { id: "photo", name: "Take your card photo", detail: "Main gate, office 1", action: "Show the photo office", place: { view: "map", id: "gate" } },
  { id: "stop", name: "Choose your bus stop", detail: "In Buses", action: "Choose my bus stop", place: { view: "buses" } },
  { id: "tour", name: "Walk the library tour", detail: "Library, every day at 11:00", action: "Show the way to the library", place: { view: "map", id: "library" } },
  { id: "advisor", name: "Meet your advisor", detail: "In People", action: "Find my advisor", place: { view: "person", id: "hala" } },
  { id: "club", name: "Join one club", detail: "In Events", action: "See club events", place: { view: "events" } },
];
