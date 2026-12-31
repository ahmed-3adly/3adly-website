export type Block =
  | { kind: "big" | "title" | "text" | "field" | "button" | "quiet"; label: string }
  | { kind: "photo" | "code" | "gap" }
  | { kind: "tiles"; count: number }
  | { kind: "card" | "sheet"; blocks: Block[] }
  | { kind: "rows" | "photoRows" | "choices"; items: string[] };

export interface Wire {
  id: string;
  name: string;
  note: string;
  blocks: Block[];
  /** The finished screen this wireframe turned into. Ideas that were dropped have none. */
  screenId?: string;
  hasTabs?: boolean;
}

export interface WireFlow {
  id: string;
  name: string;
  wires: Wire[];
}

const SHORTCUTS = 4;
const ALL_SERVICES = 12;

export const WIRE_FLOWS: WireFlow[] = [
  { id: "first-page", name: "First page", wires: [
    { id: "icons", name: "Twelve icons", note: "Fair to every service, but it does not help you choose. It moved to its own tab.", hasTabs: true, blocks: [{ kind: "photo" }, { kind: "title", label: "Services" }, { kind: "tiles", count: ALL_SERVICES }] },
    { id: "search", name: "Search first", note: "Fast when you know what you want. It moved to the top of Services.", hasTabs: true, blocks: [{ kind: "gap" }, { kind: "title", label: "What do you need?" }, { kind: "field", label: "Search" }, { kind: "rows", items: ["Koshary", "Room D214", "Bus 17:30"] }] },
    { id: "day", name: "The day as a list", note: "Shows what is coming, but not what to do now. It stayed, lower on the page.", hasTabs: true, blocks: [{ kind: "title", label: "Your day" }, { kind: "rows", items: ["09:00 Class", "12:15 Free", "13:30 Class", "15:00 Class", "17:30 Bus"] }] },
    { id: "next", name: "The next step", note: "One thing to do, with its button inside. This became the first page.", screenId: "today-lunch", hasTabs: true, blocks: [{ kind: "card", blocks: [{ kind: "text", label: "Free time" }, { kind: "big", label: "1 h 15" }, { kind: "button", label: "Order lunch" }] }, { kind: "tiles", count: SHORTCUTS }, { kind: "title", label: "Your day" }, { kind: "rows", items: ["13:30 Class", "15:00 Class"] }] },
  ] },
  { id: "lunch", name: "Order lunch", wires: [
    { id: "lunch-1", name: "Menu", note: "A photo, a name and a price on every row, so you can compare without opening a dish.", screenId: "kitchen", hasTabs: true, blocks: [{ kind: "photo" }, { kind: "title", label: "Kitchen" }, { kind: "choices", items: ["All", "Bowls", "Sweet"] }, { kind: "photoRows", items: ["Dish, price", "Dish, price", "Dish, price"] }] },
    { id: "lunch-2", name: "Make it yours", note: "All choices are in one sheet, and the menu stays behind it.", screenId: "dish", blocks: [{ kind: "gap" }, { kind: "sheet", blocks: [{ kind: "photo" }, { kind: "title", label: "Size" }, { kind: "choices", items: ["S", "M", "L"] }, { kind: "title", label: "On top" }, { kind: "choices", items: ["Onion", "Liver"] }, { kind: "field", label: "Note" }] }] },
    { id: "lunch-3", name: "Check and pay", note: "Pick up times come from your classes. There is no empty clock to fill in.", screenId: "cart", hasTabs: true, blocks: [{ kind: "title", label: "Your order" }, { kind: "rows", items: ["Dish, price"] }, { kind: "title", label: "Pick up" }, { kind: "rows", items: ["When ready", "After class 1", "After class 2"] }, { kind: "button", label: "Pay" }] },
    { id: "lunch-4", name: "Follow the order", note: "The number is the biggest thing here, because you say it at the counter.", screenId: "order", hasTabs: true, blocks: [{ kind: "card", blocks: [{ kind: "text", label: "Your number" }, { kind: "big", label: "218" }] }, { kind: "rows", items: ["Received", "Cooking", "Ready"] }, { kind: "title", label: "Next" }, { kind: "quiet", label: "Show the way" }] },
  ] },
  { id: "bus", name: "Book a bus", wires: [
    { id: "bus-1", name: "Today", note: "The next bus is already chosen. Other times are one tap away.", screenId: "today", hasTabs: true, blocks: [{ kind: "card", blocks: [{ kind: "text", label: "Bus leaves in" }, { kind: "big", label: "20 min" }, { kind: "button", label: "Book a seat" }, { kind: "quiet", label: "Other times" }] }, { kind: "tiles", count: SHORTCUTS }, { kind: "rows", items: ["09:00 Class"] }] },
    { id: "bus-2", name: "Choose a bus", note: "The time leads each row and the seats close it. A full bus stays in the list.", screenId: "buses", hasTabs: true, blocks: [{ kind: "rows", items: ["From: my stop", "To: campus"] }, { kind: "choices", items: ["Tue", "Wed", "Thu"] }, { kind: "title", label: "Next buses" }, { kind: "rows", items: ["07:30, 12 seats", "08:15, full", "09:30, 21 seats"] }] },
    { id: "bus-3", name: "Your bus", note: "Seat, code and stops are on one page, for reading while you stand in line.", screenId: "ticket", hasTabs: true, blocks: [{ kind: "card", blocks: [{ kind: "title", label: "07:30 to 08:20" }, { kind: "text", label: "Seat 14" }, { kind: "code" }] }, { kind: "title", label: "On the way" }, { kind: "rows", items: ["Stop 1", "Stop 2", "Campus"] }] },
    { id: "bus-4", name: "One pass", note: "The same code works for the bus, the gate and the library.", screenId: "pass", hasTabs: true, blocks: [{ kind: "card", blocks: [{ kind: "code" }, { kind: "title", label: "Name" }] }, { kind: "rows", items: ["Gate", "Bus, seat 14", "Bike", "Food"] }] },
  ] },
  { id: "event", name: "Go to an event", wires: [
    { id: "event-1", name: "Events", note: "The filters sit above the photos, and one of them shows only where you are going.", screenId: "events", hasTabs: true, blocks: [{ kind: "field", label: "Search" }, { kind: "choices", items: ["All", "Going", "Free"] }, { kind: "photo" }, { kind: "text", label: "Time, name, price" }, { kind: "photo" }] },
    { id: "event-2", name: "One event", note: "Your answer comes before the facts, so you see at once that you are going.", screenId: "event", hasTabs: true, blocks: [{ kind: "photo" }, { kind: "title", label: "Event name" }, { kind: "title", label: "You are going" }, { kind: "quiet", label: "Add to calendar" }, { kind: "rows", items: ["When", "Where", "Seats"] }] },
    { id: "event-3", name: "Into your calendar", note: "You choose the reminder here, where you need it, and not deep in the settings.", screenId: "calendar", blocks: [{ kind: "gap" }, { kind: "sheet", blocks: [{ kind: "title", label: "Sunday" }, { kind: "rows", items: ["11:00 Event"] }, { kind: "title", label: "Remind me" }, { kind: "choices", items: ["30 min", "1 h", "1 day"] }, { kind: "button", label: "Add" }] }] },
    { id: "event-4", name: "The reminder", note: "The message has the place and the walking time. One tap opens the way.", screenId: "reminder", blocks: [{ kind: "card", blocks: [{ kind: "text", label: "Thursday" }, { kind: "big", label: "16:30" }] }, { kind: "card", blocks: [{ kind: "title", label: "Starts in 30 min" }, { kind: "text", label: "Place, 10 min on foot" }] }] },
  ] },
];
