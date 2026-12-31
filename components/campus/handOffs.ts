import { getBuses, getStop, SEAT_PRICE, TODAY_NAME } from "./buses";
import { getBuilding, getTrip } from "./campus";
import { CLASSES } from "./campusLife";
import type { CampusEvent } from "./events";
import { toClock } from "./format";
import type { ServiceId } from "./services";
import type { Campus } from "./useCampus";

export interface NextStep {
  service: ServiceId;
  title: string;
  detail: string;
  onOpen: () => void;
}

const TIME_TO_REACH_COUNTER = 5;

const toWay = (campus: Campus, buildingId: string): NextStep => ({
  service: "map",
  title: `Way to ${getBuilding(buildingId).name.toLowerCase()}`,
  detail: `${getTrip(getBuilding(campus.positionId), getBuilding(buildingId)).walk} min from where you are`,
  onOpen: () => campus.open("map", buildingId),
});

function getBusHome(campus: Campus, after: number): NextStep[] {
  const { homeStopId } = campus;
  if (!homeStopId) return [];
  const bus = getBuses(homeStopId, true, TODAY_NAME).find(({ time, seats }) => time > after && seats > 0);
  if (!bus || campus.seat) return [];
  return [{ service: "buses", title: `Bus home at ${toClock(bus.time)}`, detail: `To ${getStop(homeStopId).name}, ${SEAT_PRICE} EGP`, onOpen: () => campus.bookSeat(bus, TODAY_NAME) }];
}

export function getStepsAfterSeat(campus: Campus): NextStep[] {
  const { seat } = campus;
  if (!seat || seat.day !== TODAY_NAME) return [];
  if (seat.bus.isHome) return [toWay(campus, "gate")];
  const arrival = seat.bus.time + getStop(seat.bus.stopId).ride;
  const lesson = CLASSES.find(({ start }) => start > arrival);
  return [
    { service: "dining", title: "Coffee when you arrive", detail: `Fifth Cup, ready at ${toClock(arrival + TIME_TO_REACH_COUNTER)}`, onOpen: () => campus.open("kitchen", "cup") },
    ...(lesson ? [{ service: "map" as const, title: `Then ${lesson.name}`, detail: `${toClock(lesson.start)}, room ${lesson.room}`, onOpen: () => campus.open("map", lesson.buildingId) }] : []),
  ];
}

export const getStepsAfterEvent = (campus: Campus, event: CampusEvent) => [toWay(campus, event.buildingId), ...(event.isToday ? getBusHome(campus, event.end) : [])];
export const getStepsAfterOrder = (campus: Campus) => [toWay(campus, "food")];

export function getStepsAfterRide(campus: Campus): NextStep[] {
  const next = campus.plan.find(({ start }) => start > campus.now);
  return next ? [{ service: next.service, title: `Next, ${next.name}`, detail: `${toClock(next.start)}, ${getBuilding(next.buildingId).name.toLowerCase()}`, onOpen: () => campus.open("map", next.buildingId) }] : [];
}

/** Pick up times that fit the day, not every quarter of an hour. */
export function getPickUpTimes({ now, seat, plan }: Campus, wait: number) {
  const soon = now + wait;
  const times = [{ name: "As soon as ready", time: soon }];
  if (seat && !seat.bus.isHome && seat.bus.time + getStop(seat.bus.stopId).ride > soon) times.push({ name: `When I arrive, ${toClock(seat.bus.time + getStop(seat.bus.stopId).ride + TIME_TO_REACH_COUNTER)}`, time: seat.bus.time + getStop(seat.bus.stopId).ride + TIME_TO_REACH_COUNTER });
  plan.filter(({ service, end }) => (service === "courses" || service === "events") && end > soon).slice(0, 2).forEach(({ name, end }) => times.push({ name: `After ${name}, ${toClock(end + TIME_TO_REACH_COUNTER)}`, time: end + TIME_TO_REACH_COUNTER }));
  return times;
}
