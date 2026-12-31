import { useEffect, useState } from "react";

import { EARLIER, METHODS, MORNING_BALANCE, type Payment, TODAY } from "./activity";
import { type Bus, CANCEL_LIMIT, getStop, SEAT_PRICE, TODAY_NAME, type WeekDay } from "./buses";
import { getBuilding, getFare, getStation, getTrip } from "./campus";
import type { VISIT_REASONS } from "./campusLife";
import { getDish, getKitchen, getPrice, type Picks } from "./dining";
import type { CampusEvent } from "./events";
import { toClock, toCount } from "./format";
import { getMoment, HOME_STOP, type MomentId } from "./moments";
import { getPlan } from "./plan";
import { BIKE_MINIMUM, START_COOKING } from "./rules";
import type { ServiceId } from "./services";

export type ViewId = ServiceId | "today" | "all" | "pass" | "receipt" | "ticket" | "scan" | "bikehelp" | "ride" | "walk" | "floor" | "person" | "profile" | "kitchen" | "cart" | "order" | "event" | "course" | "updates";
export type Tab = "today" | "all" | "pass";

export interface Place {
  view: ViewId;
  id?: string;
}

export type SheetState = { kind: "dish"; id: string; line?: number } | { kind: "topup"; missing?: number; isAtMethod?: boolean } | { kind: "send" } | { kind: "problem"; id: string } | { kind: "dock" } | { kind: "calendar"; id: string };
export interface Line { dishId: string; picks: Picks; count: number; note?: string }
export interface Seat { bus: Bus; day: WeekDay; number: number }
/** Every ride knows where the student wants to go, so the map and the parking list can help. */
export interface Ride { fromId: string; toId: string; startedAt: number }
export interface Walk { fromId: string; toId: string; startedAt: number }
export interface StudyRoom { roomId: string; time: number }
export interface Order { number: number; kitchenId: string; lines: Line[]; total: number; placedAt: number; cooksAt: number; readyAt: number }
export interface Visit { time: string; reason: (typeof VISIT_REASONS)[number]; isShared?: boolean }
/** What is already booked when a picture on the page starts. */
export interface Bookings { seat?: Seat; ride?: Ride; walk?: Walk; order?: Order; lines?: Line[]; savedEvents?: string[]; visit?: Visit; payments?: Payment[]; calendar?: Record<string, number>; reminderId?: string }
export interface Start { moment: MomentId; place: Place; sheet?: SheetState; booked?: Bookings; minutes?: number; isStill?: boolean }

type NewPayment = Pick<Payment, "service" | "title" | "detail" | "amount" | "code"> & { state?: Payment["state"] };

const TABS: ViewId[] = ["today", "all", "pass"];
const TICK = 1000;
const NOTE_TIME = 3200;
const FIRST_SEAT = 14;
const CASH_CODE = "718 204 356";
export const AUTO_TOP_UP = 200;
const FIRST_ORDER = 218;

export const getLineTotal = ({ dishId, picks, count }: Line) => getPrice(getDish(dishId), picks) * count;
export const getCartTotal = (lines: Line[]) => lines.reduce((sum, line) => sum + getLineTotal(line), 0);

export function useCampus({ moment, place, sheet: firstSheet, booked = {}, minutes = 0, isStill }: Start) {
  const { time, buildingId } = getMoment(moment);
  const [now, setNow] = useState(time + minutes);
  const [trail, setTrail] = useState<Place[]>([place]);
  const [sheet, setSheet] = useState<SheetState | null>(firstSheet ?? null);
  const [payments, setPayments] = useState<Payment[]>(() => [...(booked.payments ?? []), ...TODAY.filter((payment) => payment.time <= time), ...EARLIER]);
  const [seat, setSeat] = useState<Seat | null>(booked.seat ?? null);
  const [ride, setRide] = useState<Ride | null>(booked.ride ?? null);
  const [walk, setWalk] = useState<Walk | null>(booked.walk ?? null);
  const [positionId, setPositionId] = useState(buildingId);
  const [studyRoom, setStudyRoom] = useState<StudyRoom | null>(null);
  const [order, setOrder] = useState<Order | null>(booked.order ?? null);
  const [lines, setLines] = useState<Line[]>(booked.lines ?? []);
  const [savedEvents, setSavedEvents] = useState<string[]>(booked.savedEvents ?? []);
  const [visit, setVisit] = useState<Visit | null>(booked.visit ?? null);
  const [doneTasks, setDoneTasks] = useState<string[]>([]);
  const [renewed, setRenewed] = useState<string[]>([]);
  const [pins, setPins] = useState<ServiceId[]>(["map", "library", "people", "clinic"]);
  /** Empty when the student does not take the bus. */
  const [homeStopId, setHomeStopId] = useState<string | null>(HOME_STOP);
  /** Services that may not send updates. */
  const [quiet, setQuiet] = useState<ServiceId[]>([]);
  const [hasAutoTopUp, setHasAutoTopUp] = useState(false);
  /** A frozen wallet pays nothing, but money can still come in. */
  const [isFrozen, setIsFrozen] = useState(false);
  /** Full buses and events where the student stands in line. */
  const [waits, setWaits] = useState<string[]>([]);
  /** Events in the calendar of the phone, with the minutes of the reminder. */
  const [calendar, setCalendar] = useState<Record<string, number>>(booked.calendar ?? {});
  /** Events the student may go to. No seat is kept for these. */
  const [maybes, setMaybes] = useState<string[]>([]);
  /** The event whose reminder is on the locked phone. */
  const [reminderId, setReminderId] = useState<string | null>(booked.reminderId ?? null);
  const [askedPapers, setAskedPapers] = useState<string[]>([]);
  const [savedFiles, setSavedFiles] = useState<string[]>([]);
  const [heldBooks, setHeldBooks] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const balance = MORNING_BALANCE + payments.filter(({ day, state }) => day === "Today" && state !== "Waiting").reduce((sum, { amount }) => sum + amount, 0);
  const isCooking = order !== null && now < order.readyAt;
  const hasArrived = walk !== null && now - walk.startedAt >= getTrip(getBuilding(walk.fromId), getBuilding(walk.toId)).walk;
  const isSeatToday = seat?.day === TODAY_NAME;
  const hasBusLeft = seat !== null && isSeatToday && seat.bus.time <= now;
  const canChangeSeat = seat !== null && (!isSeatToday || seat.bus.time - now >= CANCEL_LIMIT);
  const isMoving = !isStill && (ride !== null || isCooking || (walk !== null && !hasArrived));

  // One second on the page is one minute in the app, so a ride or an order can be followed to its end.
  useEffect(() => {
    if (!isMoving) return;
    const timer = setInterval(() => setNow((current) => current + 1), TICK);
    return () => clearInterval(timer);
  }, [isMoving]);

  useEffect(() => {
    if (!note) return;
    const timer = setTimeout(() => setNote(""), NOTE_TIME);
    return () => clearTimeout(timer);
  }, [note]);

  const here = trail[trail.length - 1];
  const open = (view: ViewId, id?: string) => { setSheet(null); setTrail([...trail, { view, id }]); };
  /** For steps that are finished: going back must not return to them. */
  const replace = (view: ViewId, id?: string) => { setSheet(null); setTrail([...trail.slice(0, -1), { view, id }]); };
  const record = ({ state = "Paid", ...payment }: NewPayment) => setPayments((current) => [{ ...payment, state, id: `n${current.length}`, day: "Today", time: now }, ...current]);

  function pay(payment: NewPayment) {
    if (isFrozen && payment.amount < 0) {
      setNote("Your wallet is frozen. Open it in your profile.");
      return false;
    }
    const missing = -payment.amount - balance;
    if (missing > 0 && hasAutoTopUp) {
      record({ service: "wallet", title: "Automatic top up", detail: METHODS[0].name, amount: Math.max(AUTO_TOP_UP, missing), state: "Received" });
    } else if (missing > 0) {
      setSheet({ kind: "topup", missing });
      return false;
    }
    if (payment.amount !== 0) record(payment);
    return true;
  }

  const refundSeat = ({ bus }: Seat) => record({ service: "buses", title: "Bus seat canceled", detail: `${toClock(bus.time)}, money back`, amount: SEAT_PRICE, state: "Refunded" });

  function bookSeat(bus: Bus, day: WeekDay) {
    const stop = getStop(bus.stopId).name;
    const payment: NewPayment = { service: "buses", title: bus.isHome ? `Bus to ${stop}` : `Bus from ${stop}`, detail: `Seat ${FIRST_SEAT}, ${toClock(bus.time)}`, amount: -SEAT_PRICE };
    if (seat && !hasBusLeft) {
      if (!canChangeSeat) return;
      // The old seat pays for the new one, so an empty wallet cannot stop the change.
      refundSeat(seat);
      record(payment);
      setNote("Your seat moved to the new bus");
    } else if (!pay(payment)) return;
    setSeat({ bus, day, number: FIRST_SEAT });
    open("ticket");
  }

  function cancelSeat() {
    if (!seat) return;
    refundSeat(seat);
    setSeat(null);
    setTrail([{ view: "today" }]);
    setNote("Seat canceled. The money is back in your wallet.");
  }

  function startRide(fromId: string, toId: string) {
    if (isFrozen) return setNote("Your wallet is frozen. Open it in your profile.");
    if (balance < BIKE_MINIMUM && !hasAutoTopUp) return setSheet({ kind: "topup", missing: BIKE_MINIMUM - balance });
    setWalk(null);
    setRide({ fromId, toId, startedAt: now });
    replace("ride");
  }

  function endRide(toId: string) {
    if (!ride) return;
    const minutes = Math.max(1, now - ride.startedAt);
    record({ service: "bikes", title: "Bike ride", detail: `${getStation(ride.fromId).name} to ${getStation(toId).name}, ${minutes} min`, amount: -getFare(minutes) });
    setRide(null);
    setPositionId(getStation(toId).buildingId);
    setSheet(null);
    setTrail([{ view: "today" }, { view: "receipt", id: `n${payments.length}` }]);
  }

  function startWalk(toId: string) {
    setWalk({ fromId: positionId, toId, startedAt: now });
    open("walk");
  }

  function endWalk() {
    if (walk && hasArrived) setPositionId(walk.toId);
    setWalk(null);
    setTrail([{ view: "today" }]);
  }

  function saveLine(line: Line, index?: number) {
    const isOtherKitchen = lines.some(({ dishId }) => getDish(dishId).kitchenId !== getDish(line.dishId).kitchenId);
    setLines(index !== undefined ? lines.map((old, position) => (position === index ? line : old)) : isOtherKitchen ? [line] : [...lines, line]);
    setSheet(null);
    setNote(index !== undefined ? "Changed" : isOtherKitchen ? "New cart: one kitchen per order" : "Added to your order");
  }

  function placeOrder(items: Line[], pickUpAt = 0) {
    if (order) return;
    const kitchen = getKitchen(getDish(items[0].dishId).kitchenId);
    const total = getCartTotal(items);
    if (!pay({ service: "dining", title: kitchen.name, detail: `Order ${FIRST_ORDER}, ${toCount(items.reduce((sum, { count }) => sum + count, 0), "item")}`, amount: -total })) return;
    const readyAt = Math.max(now + kitchen.wait, pickUpAt);
    setOrder({ number: FIRST_ORDER, kitchenId: kitchen.id, lines: items, total, placedAt: now, cooksAt: readyAt - kitchen.wait + START_COOKING, readyAt });
    setLines([]);
    setSheet(null);
    setTrail([{ view: "today" }, { view: "order" }]);
  }

  function cancelOrder() {
    if (!order) return;
    record({ service: "dining", title: `Order ${order.number} canceled`, detail: "Money back", amount: order.total, state: "Refunded" });
    setOrder(null);
    setTrail([{ view: "today" }]);
    setNote("Order canceled. The money is back in your wallet.");
  }

  function saveEvent(event: CampusEvent) {
    if (!pay({ service: "events", title: event.name, detail: `1 seat, ${event.day.toLowerCase()} ${toClock(event.start)}`, amount: -event.price })) return;
    setSavedEvents([...savedEvents, event.id]);
    setMaybes(maybes.filter((id) => id !== event.id));
    setNote("Your seat is saved");
    if (calendar[event.id] === undefined) setSheet({ kind: "calendar", id: event.id });
  }

  function leaveEvent(event: CampusEvent) {
    if (event.price > 0) record({ service: "events", title: `${event.name} canceled`, detail: "Money back", amount: event.price, state: "Refunded" });
    setSavedEvents(savedEvents.filter((id) => id !== event.id));
    setNote(calendar[event.id] === undefined ? "Seat given back" : "Seat given back, also in your calendar");
    forgetInCalendar(event.id);
  }

  const forgetInCalendar = (eventId: string) => setCalendar(Object.fromEntries(Object.entries(calendar).filter(([id]) => id !== eventId)));

  function toggleMaybe(event: CampusEvent) {
    const isMaybe = maybes.includes(event.id);
    setMaybes(isMaybe ? maybes.filter((id) => id !== event.id) : [...maybes, event.id]);
    if (isMaybe) forgetInCalendar(event.id);
    else setSheet({ kind: "calendar", id: event.id });
  }

  function addToCalendar(event: CampusEvent, minutes: number) {
    setCalendar({ ...calendar, [event.id]: minutes });
    setSheet(null);
    setNote("In your phone calendar, with a reminder");
  }

  function removeFromCalendar(eventId: string) {
    forgetInCalendar(eventId);
    setSheet(null);
    setNote("Removed from your calendar");
  }

  return {
    now, here, sheet, balance, payments, seat, ride, walk, hasArrived, positionId, studyRoom, order, lines, savedEvents, visit, doneTasks, renewed, pins, homeStopId, quiet, hasAutoTopUp, isFrozen, waits, calendar, maybes, reminderId, askedPapers, savedFiles, heldBooks, note, moment, isCooking,
    plan: getPlan({ seat, order, savedEvents, studyRoom }),
    canGoBack: trail.length > 1,
    tab: (trail.findLast(({ view }) => TABS.includes(view))?.view ?? "all") as Tab,
    hasBusLeft, canChangeSeat,
    open, setSheet, setLines, setNote, setVisit, setDoneTasks, setRenewed, setPins, setHomeStopId, setQuiet, setHasAutoTopUp, setIsFrozen, setAskedPapers, setSavedFiles, setHeldBooks, bookSeat, cancelSeat, startRide, endRide, startWalk, endWalk, setStudyRoom, saveLine, placeOrder, cancelOrder, saveEvent, leaveEvent, toggleMaybe, addToCalendar, removeFromCalendar, setReminderId,
    openTab: (view: Tab) => { setSheet(null); setTrail([{ view }]); },
    goBack: () => setTrail(trail.slice(0, -1)),
    collectOrder: () => { setOrder(null); setTrail([{ view: "today" }]); setNote("Enjoy your meal"); },
    topUp: (amount: number, method: string) => record({ service: "wallet", title: "Top up", detail: method, amount, state: "Received" }),
    askForCashCode: (amount: number) => { record({ service: "wallet", title: "Top up with cash", detail: "Any payment shop", amount, state: "Waiting", code: CASH_CODE }); open("receipt", `n${payments.length}`); },
    askFamily: (amount: number) => { record({ service: "wallet", title: "Asked my family", detail: "They pay with a link", amount, state: "Waiting" }); open("receipt", `n${payments.length}`); },
    receiveCash: (id: string) => { setPayments(payments.map((payment) => (payment.id === id ? { ...payment, state: "Received" } : payment))); setNote("The money is in your wallet"); },
    send: (friend: string, amount: number) => { if (pay({ service: "wallet", title: `To ${friend}`, detail: "Sent to a friend", amount: -amount })) { setSheet(null); setNote(`${amount} EGP sent to ${friend}`); } },
    report: (id: string, problem: string) => { setPayments(payments.map((payment) => (payment.id === id ? { ...payment, problem, state: "Under review" } : payment))); setSheet(null); },
    toggleWait: (id: string) => { setWaits(waits.includes(id) ? waits.filter((wait) => wait !== id) : [...waits, id]); setNote(waits.includes(id) ? "You left the line" : "You are in line. You pay only if you get a seat."); },
    togglePin: (id: ServiceId) => setPins(pins.includes(id) ? pins.filter((pin) => pin !== id) : [...pins, id]),
  };
}

export type Campus = ReturnType<typeof useCampus>;
