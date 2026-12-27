export interface Point {
  title: string;
  text: string;
}

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const image = (name: string, width: number, height: number, alt: string): Shot => ({
  src: `/work/alkoupon/${name}.webp`,
  width,
  height,
  alt,
});

export const LIVE_URL = "https://alkoupon.com";

export const SHOTS = {
  hero: image("hero", 2200, 1238, "AlKoupon home page in English on desktop and in Arabic on a phone"),
  beforeAfter: image("before-after", 2200, 1375, "The old home page with banners and a slider, behind the new yellow home page with a store search"),
  search: image("search", 2000, 1094, "Typing the Arabic word for Noon on the English site shows the Noon store with 4 offers"),
  countries: image("countries", 2000, 734, "Offers by country: UAE 174, Saudi Arabia 149, Kuwait 129, Qatar 121, Bahrain 116, Oman 116"),
  receipt: image("receipt", 780, 736, "Checkout receipt on an offer page: tested on 29 October 2026 in the UAE, cart total 390 dirhams, code minus 78, you pay 312"),
  whiteFriday: image("white-friday", 1600, 1000, "White Friday page in coral"),
  yearEnd: image("year-end", 1600, 1000, "Year-End Sale page in dark blue with a countdown to 2027"),
  ramadan: image("season-ramadan", 1600, 1000, "Ramadan Offers page in deep red with Sadu patterns"),
  whatsapp: image("phone-whatsapp", 780, 1688, "Arabic store page with an invitation to follow the WhatsApp channel under the offer"),
  email: image("phone-email", 780, 1688, "Arabic sign-up form for one email a week"),
  videos: image("videos", 2000, 977, "Short videos on the home page"),
  guides: image("guides", 2000, 758, "Guides and report section: how to use a Noon code, a SHEIN code, and whether a discount is real"),
  concepts: image("concepts", 2200, 1375, "Three Arabic home page ideas: a friendly ticket, a market ticket and a newspaper"),
} satisfies Record<string, Shot>;

export const SUMMARY = [
  { term: "Find", title: "One question on the first screen", text: "“Which store are you shopping at?” It works in Arabic and English, whichever version you are on." },
  { term: "Trust", title: "Proof beside the button", text: "Dates, countries and real checkout receipts answer doubts before the shopper leaves." },
  { term: "Come back", title: "Reasons to return", text: "Season pages, a weekly email, WhatsApp and short videos keep the brand in mind." },
];

export const FACTS = [
  { term: "Project", detail: "Live shopping website, 2026" },
  { term: "Work", detail: "UX, UI, Arabic and English copy, design system, build with AI tools" },
  { term: "Market", detail: "UAE, Saudi Arabia, Kuwait, Qatar, Bahrain, Oman" },
  { term: "Size", detail: "110 stores and almost 200 offers, December 2026" },
];

export const FIND_POINTS: Point[] = [
  { title: "Search in either language", text: "Type نون on the English site and Noon appears. Different Arabic spellings of the same name work too." },
  { title: "Browse by country", text: "A code for the UAE can fail in Saudi Arabia. Shoppers start from their country and avoid the wrong ones." },
  { title: "Narrow it down", text: "Categories, codes or deals, and a store list from A to Z. Arabic has its own letters." },
];

export const TRUST_POINTS: Point[] = [
  { title: "A receipt from a real checkout", text: "Cart 390 dirhams, code −78, you pay 312. Tested offers show the date, the country and the checkout screenshot." },
  { title: "One tap to use it", text: "The button copies the code and opens the store. Three short steps show where to paste it." },
  { title: "Clear before the tap", text: "The saving, the countries and the last check sit on the card. If there is no check date, none is shown." },
  { title: "There is always a next step", text: "More offers from the same store and similar stores follow every offer, so an ended code is not a dead end." },
];

export const SEASONS = [
  { shot: SHOTS.whiteFriday, title: "White Friday", text: "Loud and fast, with the season’s codes first." },
  { shot: SHOTS.yearEnd, title: "Year-End", text: "A countdown to a real date, never a fake one." },
  { shot: SHOTS.ramadan, title: "Ramadan", text: "Grouped by what families buy: clothes, perfume, home and gifts." },
];

export const RETURN_POINTS: Point[] = [
  { title: "WhatsApp, where Gulf shoppers already are", text: "The invitation sits right under the offer on Arabic pages." },
  { title: "One email a week", text: "New subscribers confirm their address first, so the list holds real people." },
  { title: "Made to be shared", text: "Every offer can be sent on WhatsApp, X, Facebook, Telegram or Instagram." },
];

export const FOUND_POINTS: Point[] = [
  { title: "Answers people search for", text: "Each store has its own questions, guides and tips, written for Arabic and for English." },
  { title: "Ready for AI assistants", text: "The site publishes its live offers in a format that tools such as ChatGPT can read." },
];

export const TEAM_POINTS: Point[] = [
  { title: "Put any offer first", text: "Tick a box to pin an offer or a store to the home page. No designer needed." },
  { title: "Run a sale with a checkbox", text: "Mark the White Friday offers and the season page puts them on top." },
  { title: "Email that prepares itself", text: "The site picks live offers and builds the weekly email. Nothing is sent until a person approves it with one tap." },
  { title: "Room for partners", text: "Banner spaces have a fixed size and their own version for each language, so the page never jumps." },
];

export const FOR_YOUR_STORE = [
  { here: "Search that understands Arabic and English", there: "Customers find your product however they spell it" },
  { here: "Checkout receipts beside the offer", there: "Reviews, delivery dates and return rules beside the Buy button" },
  { here: "Offers by country", there: "The right price, stock and delivery for each country" },
  { here: "Season pages from one design", there: "Ramadan and White Friday campaigns without a new website" },
  { here: "WhatsApp and a weekly email", there: "Your own way to reach customers, without paying for every visit" },
];
