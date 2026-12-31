import { getStop, TODAY_NAME } from "./buses";
import { CLASSES, STUDY_ROOMS } from "./campusLife";
import { getKitchen } from "./dining";
import { EVENTS } from "./events";
import type { ServiceId } from "./services";
import type { Order, Place, Seat, StudyRoom } from "./useCampus";

export interface PlanItem {
  id: string;
  service: ServiceId;
  name: string;
  detail: string;
  start: number;
  end: number;
  buildingId: string;
  place: Place;
}

interface Bookings { seat: Seat | null; order: Order | null; savedEvents: string[]; studyRoom: StudyRoom | null }

const PICK_UP_TIME = 10;
const STUDY_TIME = 60;

/** One day from every service. Today, the map, the pass and the pick up times all read this list. */
export function getPlan({ seat, order, savedEvents, studyRoom }: Bookings): PlanItem[] {
  const items: PlanItem[] = CLASSES.map(({ id, name, start, end, room, buildingId }) => ({ id, service: "courses", name, detail: `Room ${room}`, start, end, buildingId, place: { view: "map", id: buildingId } }));
  EVENTS.filter(({ isToday, id }) => isToday && savedEvents.includes(id)).forEach(({ id, name, start, end, buildingId }) => items.push({ id, service: "events", name, detail: "Your seat is saved", start, end, buildingId, place: { view: "event", id } }));
  if (seat?.day === TODAY_NAME) items.push({ id: "seat", service: "buses", name: seat.bus.isHome ? "Bus home" : "Bus to campus", detail: `Seat ${seat.number}`, start: seat.bus.time, end: seat.bus.time + getStop(seat.bus.stopId).ride, buildingId: "gate", place: { view: "ticket" } });
  if (order) items.push({ id: "order", service: "dining", name: `Pick up order ${order.number}`, detail: getKitchen(order.kitchenId).name, start: order.readyAt, end: order.readyAt + PICK_UP_TIME, buildingId: "food", place: { view: "order" } });
  if (studyRoom) items.push({ id: "study", service: "library", name: STUDY_ROOMS.find(({ id }) => id === studyRoom.roomId)?.name ?? "Study room", detail: "Booked for one hour", start: studyRoom.time, end: studyRoom.time + STUDY_TIME, buildingId: "library", place: { view: "library" } });
  return items.toSorted((a, b) => a.start - b.start);
}
