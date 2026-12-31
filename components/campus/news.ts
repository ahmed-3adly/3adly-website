import { getBuses, TODAY_NAME } from "./buses";
import { BUILDINGS, getBuilding, getNearStations } from "./campus";
import { LOANS, TASKS } from "./campusLife";
import { KITCHENS } from "./dining";
import { EVENTS } from "./events";
import { toClock } from "./format";
import { PEOPLE } from "./people";
import type { ServiceId } from "./services";
import type { Campus } from "./useCampus";

const NOON = 12 * 60;

/** One live fact under each service, so the page of services also says what is going on. */
export function getNews(campus: Campus, id: ServiceId): string {
  const { now, homeStopId, seat, order, visit, pins, positionId } = campus;
  switch (id) {
    case "buses": {
      if (seat) return `Seat ${seat.number}`;
      const bus = homeStopId && getBuses(homeStopId, now > NOON, TODAY_NAME).find(({ time, seats }) => time > now && seats > 0);
      return bus ? `Next ${toClock(bus.time)}` : "All lines";
    }
    case "bikes": return `${getNearStations(getBuilding(positionId))[0].bikes} near you`;
    case "map": return `${BUILDINGS.length} buildings`;
    case "courses": return `${TASKS.filter(({ id: task, isSoon }) => isSoon && !campus.doneTasks.includes(task)).length} due soon`;
    case "library": return `${LOANS.length} books out`;
    case "people": return `${PEOPLE.length} contacts`;
    case "dining": return order ? `Order ${order.number}` : `${KITCHENS.filter(({ until }) => until > now).length} open`;
    case "events": return `${EVENTS.filter(({ isToday, start }) => isToday && start > now).length} today`;
    case "clinic": return visit ? `Sun ${visit.time}` : "Book a visit";
    case "first": return "5 steps";
    case "pins": return `${pins.length} chosen`;
    default: return "";
  }
}
