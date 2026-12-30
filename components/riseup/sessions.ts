export type StageId = "capital" | "creative" | "tech" | "circle";
export type DayId = "16" | "17";

export const STAGES: Record<StageId, string> = {
  capital: "Capital Stage",
  creative: "Creative Stage",
  tech: "Tech Stage",
  circle: "Speakers’ circle",
};
export const STAGE_IDS = Object.keys(STAGES) as StageId[];

export const DAYS: { id: DayId; name: string }[] = [
  { id: "16", name: "Thu" },
  { id: "17", name: "Fri" },
];

const MINUTES = 60;
const NOON = 12;

export interface Session {
  id: string;
  title: string;
  /** Used where a full title cannot fit, such as the timeline. */
  short: string;
  stage: StageId;
  kind: "Talk" | "Panel" | "Keynote" | "8 people";
  day: DayId;
  /** Minutes after midnight. */
  start: number;
  end: number;
  speakers: { name: string; role?: string }[];
  about: string;
  /** Only speakers’ circles have a limited number of seats. */
  seats?: number;
}

const at = (hour: number, minute = 0) => hour * MINUTES + minute;
const toPeople = (...names: string[]) => names.map((name) => ({ name }));

export const LONG_TITLE = "Weaving a Tale of Data: Techniques for Enhancing Your Dashboards and Presentations With Effective Storytelling";
export const CIRCLE_ID = "ecommerce";
export const MUSEUM = "Grand Egyptian Museum";

/** Published program of RiseUp Summit ’23, days one and two. The day three list is no longer public. */
export const SESSIONS: Session[] = [
  { id: CIRCLE_ID, title: "The future of e-commerce", short: "E-commerce", stage: "circle", kind: "8 people", day: "16", start: at(18), end: at(19), speakers: toPeople("Mohammed Aldossary", "Ahmad Yousry"), about: "One hour around a table with the speakers, for a group of eight.", seats: 8 },
  { id: "empire", title: "How to Build an Empire", short: "Build an Empire", stage: "tech", kind: "Talk", day: "16", start: at(18, 10), end: at(18, 45), speakers: [{ name: "Ronaldo Mouchawar", role: "Vice President, Amazon MENA" }, { name: "Dina El Mofty" }], about: "The founder of Souq.com on growing it into the region’s leading online store, and what comes next for e-commerce." },
  { id: "storytelling", title: "Innovative Storytelling", short: "Storytelling", stage: "creative", kind: "Panel", day: "16", start: at(18, 10), end: at(18, 55), speakers: toPeople("Saida El Harakany", "Mahmoud Rashad", "Yasmine El Dorghamy", "Malak Fouad", "Karima Mansour"), about: "Storytellers on new mediums, new audiences and using technology to tell stories of heritage." },
  { id: "fintech", title: "Paving the Fintech Future", short: "Fintech Future", stage: "tech", kind: "Panel", day: "16", start: at(20, 20), end: at(21, 5), speakers: toPeople("Prakriti Singh", "Tarek Ali Taha", "Ayman Essawy", "Sherif Aziz", "Alain El Hajj", "Yasmine Mohamed Henna", "Mohamed El Sabban"), about: "The state of fintech in Egypt: trends, rules, and the part that companies and investors play." },
  { id: "raise", title: "The best time to raise funds", short: "Raise funds", stage: "circle", kind: "8 people", day: "16", start: at(21), end: at(22), speakers: toPeople("Karima El Hakim", "Mariam Kamel"), about: "One hour around a table with the speakers, for a group of eight.", seats: 8 },
  { id: "accelerator", title: "Why and How to Join an International Accelerator", short: "Accelerators", stage: "capital", kind: "Talk", day: "16", start: at(21, 15), end: at(21, 50), speakers: [{ name: "Youcef Oudjidane", role: "Co-founder, Bloom" }, { name: "Shady El Tohfa", role: "Co-founder and CEO, Amenli" }], about: "What an international accelerator gives a startup that a local one does not." },
  { id: "africa", title: "Africa: The New Go-To", short: "Africa", stage: "capital", kind: "Talk", day: "17", start: at(14), end: at(15), speakers: [{ name: "Dario Giuliani" }, { name: "Mareme Dieng", role: "Africa Lead, 500 Global" }, ...toPeople("Wossen Ayele", "Lars Veul", "Elizabeth Rossiello", "Mark Kleyner", "Idris Bello")], about: "Why funding in Africa keeps growing, with lessons on infrastructure and talent." },
  { id: "health", title: "The Role of Innovation and AI in Transforming the Healthcare Industry", short: "AI in Healthcare", stage: "tech", kind: "Keynote", day: "17", start: at(15, 10), end: at(15, 35), speakers: [{ name: "Mohamed Saleh", role: "Health and Life Sciences Lead, Microsoft" }], about: "How AI changes patient care and the search for new drugs." },
  { id: "invest", title: "The Future of Investments in the Region", short: "Investing", stage: "capital", kind: "Talk", day: "17", start: at(16, 55), end: at(17, 55), speakers: [{ name: "Ayman Ismail", role: "Director, AUC Venture Labs" }, { name: "Mohamed Elzubi" }, { name: "Amal Enan", role: "Partner, 500 Global" }, { name: "Hashim Nabulsi", role: "Investments Director, NEOM" }, ...toPeople("Anissa Kanoun", "Aditya Kathpalia", "Anurag Agarwal", "Kushal Shah", "Tammer Qaddumi", "Heba Ali")], about: "Where new investment in the region goes, and what makes it work." },
  { id: "graphic", title: "The Evolution of Graphic Design", short: "Graphic Design", stage: "creative", kind: "Panel", day: "17", start: at(16, 55), end: at(17, 35), speakers: toPeople("Nada Hesham", "Ahmad Saqf Alhait", "Jochen Braun", "Ghalia Elsrakbi", "Nardine Shenouda"), about: "Ten years of design, from print to screens and user-centered work." },
  { id: "data", title: LONG_TITLE, short: "A Tale of Data", stage: "tech", kind: "Talk", day: "17", start: at(16, 55), end: at(17, 25), speakers: toPeople("Nathan Makdad"), about: "How to use stories in dashboards and presentations, so that people remember the numbers." },
  { id: "directors", title: "From a Director’s Perspective: Ads VS TV", short: "Ads VS TV", stage: "creative", kind: "Talk", day: "17", start: at(18, 10), end: at(18, 45), speakers: toPeople("Yahya Ismail", "Dibo", "Eslam Hossam"), about: "Three directors on what changes between a commercial and a series." },
  { id: "boom", title: "The Fintech Boom in Africa", short: "Fintech Boom", stage: "tech", kind: "Panel", day: "17", start: at(18, 10), end: at(18, 55), speakers: toPeople("Efayomi Carr", "Malak El Baba", "Ifeoluwa “IO” Orioke", "Meghan McCormick", "Akram Eladawy"), about: "Mobile payments, digital banks and the rules around them." },
  { id: "endgame", title: "The Endgame: Winning Exits for Startups & VCs", short: "Winning Exits", stage: "capital", kind: "Talk", day: "17", start: at(19, 40), end: at(20, 25), speakers: toPeople("Laith Zraikat", "Zeid Husban", "Sameh Saleh", "Bassem Raafat"), about: "How to plan an exit, from the first options to closing the deal." },
  { id: "recession", title: "Are Recessions a Threat or an Opportunity?", short: "Recessions", stage: "capital", kind: "Talk", day: "17", start: at(20, 25), end: at(21, 10), speakers: [{ name: "Shinez Chalabi", role: "Business Acceleration Head, Google" }, ...toPeople("Noureddine Tayebi", "Mostafa Amin", "Onsi Sawiris")], about: "What a downturn takes from startups, and what it opens up." },
];

export const getSession = (id: string) => SESSIONS.find((session) => session.id === id) ?? SESSIONS[0];

export function toTime(minutes: number): string {
  const hour = Math.floor(minutes / MINUTES);
  return `${hour % NOON || NOON}:${String(minutes % MINUTES).padStart(2, "0")} ${hour < NOON ? "AM" : "PM"}`;
}

export const toRange = ({ start, end }: Pick<Session, "start" | "end">) => `${toTime(start)} - ${toTime(end)}`;

export function toLength(minutes: number): string {
  const hours = Math.floor(minutes / MINUTES);
  return [hours && `${hours} h`, minutes % MINUTES && `${minutes % MINUTES} min`].filter(Boolean).join(" ");
}
