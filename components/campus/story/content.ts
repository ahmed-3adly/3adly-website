export const FACTS = [
  { term: "My role", detail: "Product designer. I mapped the full journey, ran interviews and worked on the design." },
  { term: "How long", detail: "Three years, in phases. Each phase opened a new service." },
  { term: "Made for", detail: "Four groups: students, faculty, staff and alumni." },
  { term: "The team", detail: "A design team, a team of mobile developers and a project manager." },
  { term: "Released", detail: "On iPhone and Android, with more than 10,000 downloads on Google Play." },
  { term: "On this page", detail: "A redesign with a new name. The original had the same twelve services." },
];

export const KEPT = [
  { title: "Kept from the original", text: "Twelve services in one app. A campus wallet with top up, send and dispute. Bikes you unlock with a code, with help, past rides and a rating. Bus times by stop and day, with favorite stops. Food with options for each dish. Events with RSVP that go into the calendar of the phone, a directory and the library. Maps of the campus and of the inside of the buildings. Courses with marks and files." },
  { title: "New for this page", text: "The first page that follows the day. One search. The bar that keeps a ride or an order in sight. Next steps after every booking. Pick up times that fit your classes. Routes on the map. The rules in the table, and the calculator for your marks. One pass for everything. The opening animation and the first setup. The wireframes, redrawn for the new flows. Updates that come from what you booked, not from ads." },
  { title: "Sample data", text: "Names, prices, rules, marks, classes, events, bus times, the campus plan and the floor plans are made for this page. The bus stops are real places in Cairo. Nothing you type leaves your browser." },
];

export const COLORS = [
  { name: "Now", value: "#f9a113", use: "Only what happens now: the next step, a ride, a place on the map", ratio: "Text on it 8.4:1", isLight: true },
  { name: "Blue", value: "#073b78", use: "What you can press, and your money", ratio: "Text on it 11:1", isLight: false },
  { name: "Ink", value: "#081b31", use: "Text", ratio: "On the page 16:1", isLight: false },
  { name: "Page", value: "#f3f6fa", use: "Behind every screen", ratio: "A little blue, not grey", isLight: true },
  { name: "Quiet", value: "#dee7f2", use: "Second buttons and the open tab", ratio: "Text on it 13.9:1", isLight: true },
  { name: "Wrong", value: "#970911", use: "Not enough money, few seats. Always with words", ratio: "On white 8.9:1", isLight: false },
];

export const RATIOS = [
  { name: "The next step", back: "#f9a113", text: "#081b31", ratio: "8.4" },
  { name: "Buttons and wallet", back: "#073b78", text: "#ffffff", ratio: "11.0" },
  { name: "Small text", back: "#f3f6fa", text: "#354a5f", ratio: "8.4" },
  { name: "Something is wrong", back: "#ffffff", text: "#970911", ratio: "8.9" },
];

export const SOURCES = [
  { name: "National Eye Institute, color blindness", href: "https://www.nei.nih.gov/health/color_blindness/facts_about" },
  { name: "W3C, enhanced contrast", href: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced" },
];

export const DECISIONS = [
  { title: "Start from the day, not from the service", text: "The first page shows one next step with its action inside. The student does not have to know which service it belongs to." },
  { title: "Build shared things once", text: "One wallet, one map, one pass, one day and one list of updates. A new service plugs into them and does not bring its own." },
  { title: "Teach the app once", text: "Every service uses the same rows, buttons and receipts. If you can book a bus, you can order lunch." },
  { title: "Keep everything two taps away", text: "Any service opens from the Services tab. The four you use most are on the first page, and search finds a dish, a room or a person." },
];
