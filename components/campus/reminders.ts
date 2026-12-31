import type { CampusEvent } from "./events";
import { toWait } from "./format";

const ONE_DAY = 24 * 60;
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
/** The sample month starts on a Wednesday. */
const FIRST_DAY = 3;

export const REMINDERS = [
  { name: "30 min", minutes: 30 },
  { name: "1 hour", minutes: 60 },
  { name: "1 day", minutes: ONE_DAY },
];

export const toDate = (date: number) => `${DAY_NAMES[(FIRST_DAY + date - 1) % DAY_NAMES.length]}, ${date} April`;
export const getReminderName = (minutes: number) => REMINDERS.find((reminder) => reminder.minutes === minutes)?.name ?? REMINDERS[0].name;

/** When the phone shows the reminder, and what it says. */
export function getReminder({ name, date, start }: CampusEvent, minutes: number) {
  const isDayBefore = minutes === ONE_DAY;
  return { date: isDayBefore ? date - 1 : date, time: isDayBefore ? start : start - minutes, title: `${name} ${isDayBefore ? "is tomorrow" : `starts in ${minutes === 60 ? "1 hour" : toWait(minutes)}`}` };
}
