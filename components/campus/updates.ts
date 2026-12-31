import { TODAY_NAME } from "./buses";
import { getBuilding } from "./campus";
import { LOANS, TASKS } from "./campusLife";
import { EVENTS, getEvent, PLACE_IN_LINE } from "./events";
import { toClock, toInline, toWait } from "./format";
import type { ServiceId } from "./services";
import type { Campus, Place } from "./useCampus";

export interface Update {
  id: string;
  service: ServiceId;
  title: string;
  detail: string;
  place: Place;
}

/** Nobody writes these messages: every line comes from something the student booked, borrowed or has to hand in. */
export function getUpdates(campus: Campus): Update[] {
  const { now, seat, hasBusLeft, order, isCooking, savedEvents, studyRoom, quiet, renewed, doneTasks, visit, payments, waits, maybes } = campus;
  const items: Update[] = [];
  if (order) items.push({ id: "order", service: "dining", title: isCooking ? `Order ${order.number} is cooking` : `Order ${order.number} is ready`, detail: isCooking ? `Ready at ${toClock(order.readyAt)}` : "Pick it up at the food court", place: { view: "order" } });
  if (seat?.day === TODAY_NAME && !hasBusLeft) items.push({ id: "seat", service: "buses", title: `Your bus leaves in ${toWait(seat.bus.time - now)}`, detail: `Seat ${seat.number}, ${toClock(seat.bus.time)}`, place: { view: "ticket" } });
  savedEvents.map(getEvent).filter(({ isToday, start }) => isToday && start > now).forEach(({ id, name, start, buildingId }) => items.push({ id, service: "events", title: `${name} starts in ${toWait(start - now)}`, detail: getBuilding(buildingId).name, place: { view: "event", id } }));
  if (studyRoom && studyRoom.time > now) items.push({ id: "study", service: "library", title: `Your study room is free at ${toClock(studyRoom.time)}`, detail: "Booked for one hour", place: { view: "library" } });
  payments.filter(({ state }) => state === "Under review").forEach(({ id, title, problem }) => items.push({ id, service: "wallet", title: `We are checking “${title}”`, detail: `${problem}. Answer in 2 days`, place: { view: "receipt", id } }));
  TASKS.filter(({ id, isSoon }) => isSoon && !doneTasks.includes(id)).forEach(({ id, name, due, classId }) => items.push({ id, service: "courses", title: name, detail: `Hand in ${toInline(due)}`, place: { view: "course", id: classId } }));
  LOANS.filter(({ id, isSoon }) => isSoon && !renewed.includes(id)).forEach(({ id, name, due }) => items.push({ id, service: "library", title: name, detail: `${due}. You can renew it`, place: { view: "library" } }));
  payments.filter(({ state }) => state === "Waiting").forEach(({ id, amount, code }) => items.push({ id, service: "wallet", title: code ? `Pay ${amount} EGP at a shop` : `Waiting for ${amount} EGP`, detail: code ? "Your code works until tomorrow" : "You asked your family", place: { view: "receipt", id } }));
  EVENTS.filter(({ id }) => waits.includes(id)).forEach(({ id, name, day }) => items.push({ id: `wait-${id}`, service: "events", title: `You are in line for ${name}`, detail: `${day}. Place ${PLACE_IN_LINE}`, place: { view: "event", id } }));
  if (waits.some((id) => EVENTS.every((event) => event.id !== id))) items.push({ id: "wait-bus", service: "buses", title: "You are in line for a bus", detail: `Place ${PLACE_IN_LINE}. You pay only if you get a seat`, place: { view: "buses" } });
  EVENTS.filter(({ id, seats }) => maybes.includes(id) && seats > 0).forEach(({ id, name, day, seats }) => items.push({ id: `maybe-${id}`, service: "events", title: `Still thinking about ${name}?`, detail: `${day}. ${seats} seats left`, place: { view: "event", id } }));
  if (visit) items.push({ id: "visit", service: "clinic", title: `Clinic visit on Sunday, ${visit.time}`, detail: "Bring your pass", place: { view: "clinic" } });
  return items.filter(({ service }) => !quiet.includes(service));
}
