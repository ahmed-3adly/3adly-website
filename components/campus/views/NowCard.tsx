import { getBuses, getStop, SEAT_PRICE, TODAY_NAME } from "../buses";
import { getBuilding, getFare, getTrip, STATIONS } from "../campus";
import { CLASSES } from "../campusLife";
import { getDish, getKitchen, getPrice } from "../dining";
import { getEvent } from "../events";
import { toClock, toMoney, toWait } from "../format";
import { USUAL } from "../moments";
import type { Campus } from "../useCampus";

interface Step {
  what: string;
  wait: string;
  title: string;
  detail: string;
  action: string;
  onAction: () => void;
  other: string;
  onOther: () => void;
}

const STUDIO = CLASSES[0];
const PHYSICS = CLASSES[1];

function getStep(campus: Campus): Step {
  const { now, moment, open, seat, order, homeStopId } = campus;
  if (moment === "home" || (moment === "bus" && homeStopId)) {
    const isHome = moment === "home";
    const stop = getStop(homeStopId);
    const bus = getBuses(stop.id, isHome, TODAY_NAME).find(({ time, seats }) => time > now && seats > 0);
    if (seat?.day === TODAY_NAME && !campus.hasBusLeft) return { what: seat.bus.isHome ? "Bus home" : "Bus to campus", wait: toWait(seat.bus.time - now), title: `Seat ${seat.number} is yours`, detail: `Leaves ${toClock(seat.bus.time)} from ${seat.bus.isHome ? "Main gate" : getStop(seat.bus.stopId).name}`, action: "Show ticket", onAction: () => open("ticket"), other: "All buses", onOther: () => open("buses") };
    if (bus) return { what: isHome ? "Bus home" : "Bus to campus", wait: toWait(bus.time - now), title: isHome ? `To ${stop.name}` : `From ${stop.name}`, detail: `Leaves ${toClock(bus.time)}, ${stop.ride} min on the road`, action: `Book a seat, ${SEAT_PRICE} EGP`, onAction: () => campus.bookSeat(bus, TODAY_NAME), other: "Other times", onOther: () => open("buses") };
  }
  if (moment === "class" || moment === "bus") {
    const trip = getTrip(getBuilding("gate"), getBuilding(STUDIO.buildingId));
    return { what: "Next class", wait: toWait(Math.max(0, STUDIO.start - now)), title: STUDIO.name, detail: `Room ${STUDIO.room}. ${trip.walk} min on foot, ${trip.bike} by bike`, action: `Take a bike, about ${toMoney(getFare(trip.bike))} EGP`, onAction: () => open("bikes", `${STATIONS[0].id}>${STUDIO.buildingId}`), other: "Show the way", onOther: () => open("map", STUDIO.buildingId) };
  }
  if (moment === "event") {
    const event = getEvent("othello");
    const isSaved = campus.savedEvents.includes(event.id);
    return { what: "Tonight", wait: toWait(Math.max(0, event.start - now)), title: event.name, detail: isSaved ? "Your seat is saved. Theatre, doors open now" : `Theatre, ${event.seats} seats left`, action: isSaved ? "Show my pass" : `Save a seat, ${event.price} EGP`, onAction: () => (isSaved ? open("pass") : campus.saveEvent(event)), other: "Read more", onOther: () => open("event", event.id) };
  }
  if (order) return { what: getKitchen(order.kitchenId).name, wait: campus.isCooking ? toWait(order.readyAt - now) : "Ready", title: `Order ${order.number}`, detail: campus.isCooking ? `Pick it up at ${toClock(order.readyAt)}` : "Say this number at the counter", action: "Follow the order", onAction: () => open("order"), other: "Show the way", onOther: () => open("map", "food") };
  const dish = getDish(USUAL.dishId);
  return { what: "Free time", wait: toWait(Math.max(0, PHYSICS.start - now)), title: `Your usual ${dish.name.toLowerCase()}?`, detail: `Order now, pick it up at ${toClock(now + getKitchen(dish.kitchenId).wait)}`, action: `Order, ${getPrice(dish, USUAL.picks)} EGP`, onAction: () => campus.placeOrder([{ dishId: dish.id, picks: USUAL.picks, count: 1 }]), other: "See all food", onOther: () => open("dining") };
}

export function NowCard({ campus }: { campus: Campus }) {
  const { what, wait, title, detail, action, onAction, other, onOther } = getStep(campus);
  return (
    <section className="cp-now">
      <p className="cp-now-what">{what}<span>{toClock(campus.now)}</span></p>
      <p className="cp-now-wait"><span className="sr-only">In </span>{wait}</p>
      <h4>{title}</h4>
      <p>{detail}</p>
      <button type="button" className="cp-button" onClick={onAction}>{action}</button>
      <button type="button" className="cp-link" onClick={onOther}>{other}</button>
    </section>
  );
}
