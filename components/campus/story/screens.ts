import { getBuses, TODAY_NAME } from "../buses";
import { getBuilding, getTrip } from "../campus";
import { getDish, getKitchen, getPrice } from "../dining";
import { getMoment, HOME_STOP, USUAL } from "../moments";
import type { SetupStep } from "../onboarding/content";
import { START_COOKING } from "../rules";
import type { ServiceId } from "../services";
import type { Bookings, Start } from "../useCampus";

export interface Screen extends Partial<Start> {
  id: string;
  name: string;
  service?: ServiceId;
  setup?: SetupStep;
}

const SEAT_NUMBER = 14;
const ORDER_NUMBER = 218;
const MINUTES_IN = 3;
const EVENT_ID = "othello";

const lunch = getMoment("lunch").time;
const morning = getMoment("class").time;
const usual = getDish(USUAL.dishId);
const usualLine = { dishId: usual.id, picks: USUAL.picks, count: 1, note: "Sauce on the side" };

const seat: Bookings = { seat: { bus: getBuses(HOME_STOP, false, TODAY_NAME)[1], day: TODAY_NAME, number: SEAT_NUMBER } };
const ride: Bookings = { ride: { fromId: "b-gate", toId: "studios", startedAt: morning } };
const order: Bookings = { order: { number: ORDER_NUMBER, kitchenId: usual.kitchenId, lines: [usualLine], total: getPrice(usual, USUAL.picks), placedAt: lunch, cooksAt: lunch + START_COOKING, readyAt: lunch + getKitchen(usual.kitchenId).wait } };
const walk: Bookings = { walk: { fromId: "studios", toId: "library", startedAt: lunch } };
const walkPart = Math.round(getTrip(getBuilding("studios"), getBuilding("library")).walk / 2);

export const SCREEN_GROUPS: { name: string; screens: Screen[] }[] = [
  { name: "The first minute", screens: [
    { id: "welcome", name: "Welcome", setup: "welcome" },
    { id: "group", name: "About you", setup: "group" },
    { id: "stop", name: "Your bus stop", setup: "stop" },
    { id: "own-page", name: "Your first page", setup: "pins" },
    { id: "messages", name: "Your updates", setup: "updates" },
  ] },
  { name: "Every day", screens: [
    { id: "today", name: "Morning", moment: "bus" },
    { id: "today-lunch", name: "Lunch time", moment: "lunch" },
    { id: "all", name: "All services", place: { view: "all" } },
    { id: "updates", name: "Updates", moment: "event", place: { view: "updates" }, booked: { savedEvents: [EVENT_ID], visit: { time: "14:00", reason: "Papers" } } },
    { id: "profile", name: "Profile", place: { view: "profile" } },
  ] },
  { name: "Getting around", screens: [
    { id: "pass", name: "One pass", place: { view: "pass" }, booked: seat },
    { id: "buses", name: "Choose a bus", service: "buses", place: { view: "buses" } },
    { id: "ticket", name: "Your bus", service: "buses", place: { view: "ticket" }, booked: seat },
    { id: "map", name: "Map", service: "map", moment: "lunch", place: { view: "map", id: "food" } },
    { id: "floor", name: "Inside the library", service: "map", moment: "lunch", place: { view: "floor", id: "library" } },
    { id: "room", name: "Way to a room", service: "map", moment: "lunch", place: { view: "floor", id: "studios/D214" } },
    { id: "between", name: "From floor to floor", service: "map", moment: "lunch", place: { view: "floor", id: "studios/D108" } },
    { id: "walk", name: "Walking there", service: "map", moment: "lunch", minutes: walkPart, place: { view: "walk" }, booked: walk },
    { id: "bikes", name: "Bike stations", service: "bikes", moment: "class", place: { view: "bikes" } },
    { id: "bikehelp", name: "How bikes work", service: "bikes", moment: "class", place: { view: "bikehelp" } },
    { id: "scan", name: "Scan and unlock", service: "bikes", moment: "class", place: { view: "scan", id: "b-gate>studios" } },
    { id: "ride", name: "Your ride", service: "bikes", moment: "class", minutes: MINUTES_IN, place: { view: "ride" }, booked: ride },
    { id: "dock", name: "Park the bike", service: "bikes", moment: "class", minutes: MINUTES_IN, place: { view: "ride" }, booked: ride, sheet: { kind: "dock" } },
    { id: "ride-receipt", name: "Ride receipt", service: "bikes", moment: "lunch", place: { view: "receipt", id: "t2" } },
  ] },
  { name: "Food", screens: [
    { id: "dining", name: "Kitchens", service: "dining", moment: "lunch", place: { view: "dining" } },
    { id: "kitchen", name: "Menu", service: "dining", moment: "lunch", place: { view: "kitchen", id: usual.kitchenId } },
    { id: "dish", name: "Make it yours", service: "dining", moment: "lunch", place: { view: "kitchen", id: usual.kitchenId }, sheet: { kind: "dish", id: usual.id } },
    { id: "cart", name: "Check and pay", service: "dining", moment: "lunch", place: { view: "cart" }, booked: { lines: [usualLine] } },
    { id: "order", name: "Follow the order", service: "dining", moment: "lunch", minutes: MINUTES_IN, place: { view: "order" }, booked: order },
  ] },
  { name: "Money", screens: [
    { id: "wallet", name: "Wallet", service: "wallet", moment: "event", place: { view: "wallet" } },
    { id: "topup", name: "Top up", service: "wallet", moment: "event", place: { view: "wallet" }, sheet: { kind: "topup" } },
    { id: "method", name: "How to pay", service: "wallet", moment: "event", place: { view: "wallet" }, sheet: { kind: "topup", isAtMethod: true } },
    { id: "cash", name: "Pay with cash", service: "wallet", moment: "event", place: { view: "receipt", id: "n0" }, booked: { payments: [{ id: "n0", service: "wallet", title: "Top up with cash", detail: "Any payment shop", amount: 200, day: "Today", time: getMoment("event").time, state: "Waiting", code: "718 204 356" }] } },
    { id: "send", name: "Send to a friend", service: "wallet", moment: "event", place: { view: "wallet" }, sheet: { kind: "send" } },
    { id: "receipt", name: "One payment", service: "wallet", moment: "event", place: { view: "receipt", id: "t3" } },
    { id: "problem", name: "Something is wrong", service: "wallet", moment: "event", place: { view: "receipt", id: "t3" }, sheet: { kind: "problem", id: "t3" } },
  ] },
  { name: "Study and events", screens: [
    { id: "courses", name: "Courses", service: "courses", place: { view: "courses" } },
    { id: "course", name: "One course", service: "courses", place: { view: "course", id: "studio" } },
    { id: "marks", name: "Marks", service: "courses", place: { view: "course", id: "studio/Marks" } },
    { id: "files", name: "Files", service: "courses", place: { view: "course", id: "studio/Files" } },
    { id: "library", name: "Library", service: "library", place: { view: "library" } },
    { id: "events", name: "Events", service: "events", moment: "lunch", place: { view: "events" } },
    { id: "event", name: "One event", service: "events", moment: "event", place: { view: "event", id: EVENT_ID }, booked: { savedEvents: [EVENT_ID] } },
    { id: "calendar", name: "Into your calendar", service: "events", moment: "lunch", place: { view: "event", id: "abroad" }, sheet: { kind: "calendar", id: "abroad" }, booked: { savedEvents: ["abroad"] } },
    { id: "reminder", name: "The reminder", service: "events", moment: "lunch", place: { view: "event", id: EVENT_ID }, booked: { savedEvents: [EVENT_ID], calendar: { [EVENT_ID]: 30 }, reminderId: EVENT_ID } },
    { id: "first", name: "First year", service: "first", place: { view: "first" } },
  ] },
  { name: "People and help", screens: [
    { id: "people", name: "Contacts, A to Z", service: "people", place: { view: "people" } },
    { id: "person", name: "One contact", service: "people", place: { view: "person", id: "hala" } },
    { id: "clinic", name: "Clinic", service: "clinic", place: { view: "clinic" } },
    { id: "visit", name: "Visit booked", service: "clinic", place: { view: "clinic" }, booked: { visit: { time: "14:00", reason: "Papers" } } },
    { id: "pins", name: "Shortcuts", service: "pins", place: { view: "pins" } },
  ] },
];

export const SCREENS = SCREEN_GROUPS.flatMap(({ screens }) => screens);

export const ABOUT: Record<ServiceId, { text: string; link: string }> = {
  buses: { text: "Times by stop and day, with every stop on the way. Book a seat, move it, cancel it, or wait in line when the bus is full.", link: "The arrival time offers a coffee that is ready when you get off." },
  dining: { text: "Three kitchens with their hours. See what a dish contains, choose size and extras, and cancel until the cooking starts.", link: "Pick up times fit your classes and your bus." },
  bikes: { text: "Find a station, scan, ride and park anywhere. Past rides and a rating are here too.", link: "The map gives the route, and the wallet gets one receipt." },
  courses: { text: "Marks, files and tasks for each course. It also calculates what you need in the last exam.", link: "Opens the map, the teacher’s hours and a study room." },
  events: { text: "Say you are going, or maybe. The event goes into your phone calendar, and a reminder comes before it starts.", link: "Warns when you have a class or a bus at the same time." },
  library: { text: "Find a book and its shelf, renew your loans, and book a study room for one hour.", link: "The shelf opens on the floor plan, and the room goes into your day." },
  map: { text: "Search a room, a building or a person. Then go inside, and get the way from any floor to any other.", link: "Shows what you have in each building today." },
  people: { text: "Teachers, offices and help, from A to Z. Call, email or ask for a meeting.", link: "Leads you to the right door on the right floor." },
  first: { text: "Five first steps for new students, with a button for the next one.", link: "Each step opens the service that does it." },
  clinic: { text: "Book, change or cancel a visit. Only the clinic can see the reason.", link: "Your teacher can see the time, if you want. Never the reason." },
  pins: { text: "Choose the four services on your first page.", link: "Changes Today at once." },
  wallet: { text: "Top up by card, phone, cash or a link to your family. Send, freeze, or report a problem.", link: "Pays for buses, bikes, food and events." },
};
