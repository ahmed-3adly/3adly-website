export const FACTS = [
  { term: "My role", detail: "I was the designer, working with a development team and a business analyst. I designed the flows, the screens, the prototype and the design system." },
  { term: "Product", detail: "An internal system for a large music company. It holds artists, releases, songs, videos and rights, and sends them to the stores." },
  { term: "Time", detail: "The first design is from 2021. This page is mostly about phase three, June to October 2026." },
  { term: "This page", detail: "The real product belongs to the client, so the name, the look and the data here are new. The problems and the decisions are real. The singers and songs are classics I chose for this page." },
];

import type { ViewId } from "../menu";

export interface SongStop {
  name: string;
  text: string;
  codes: string;
}

export const JOURNEY: SongStop[] = [
  { name: "Artist", text: "The people behind the song, in Arabic and English, with the names each store uses for their jobs.", codes: "Artists, contributors, roles" },
  { name: "Release", text: "The album, its songs, covers, words and papers. One code for the release and one for every song.", codes: "UPC, ISRC, documents" },
  { name: "Rights", text: "Who owns it, how much of it, where, and until when.", codes: "Ownership, territories, dates" },
  { name: "Stores", text: "Each store wants its own package. A wrong code or a small cover, and it is refused.", codes: "Packages, formats, history" },
  { name: "Money", text: "Stores send back files with the plays. The system reads them as one report, and watches for copies.", codes: "Revenue, monitoring" },
];

export interface Module {
  name: string;
  does: string;
  pieces: string[];
  /** The screen that shows it in the product above. */
  view?: ViewId;
}

export const DESIGNED: Module[] = [
  { name: "Custom fields", view: "fields", does: "Teams add their own fields to artists, songs and releases.", pieces: ["Text, number, date, link and shared lists", "One choice or many", "A preview of the real form", "A warning before an edit changes old records", "Artist page with more than eight fields"] },
  { name: "Importer", view: "importer", does: "Many releases go in as one package.", pieces: ["Seven upload steps", "Empty, ready, running, broken and finished states", "The reason under each broken row", "Retry one or all"] },
  { name: "Export and filters", view: "tracks", does: "People find a group of records and take it with them.", pieces: ["Filters for releases, songs and contributors", "Export menus for releases, songs and videos"] },
  { name: "Release details", view: "releases", does: "Everything a store asks for, on one page.", pieces: ["Songs, videos, documents, words, moving covers and notes", "Send, take down and download a package", "A warning before a release leaves a store"] },
  { name: "Revenue", view: "revenue", does: "The files from the stores become one report.", pieces: ["Upload log", "Upload, edit and delete", "Empty states"] },
  { name: "Audit log", view: "audit", does: "Every change keeps its before and after.", pieces: ["Five kinds of change", "Filters by person and action", "Before and after, side by side"] },
  { name: "Delivery history", view: "deliveries", does: "Every try, with the reason when a store says no.", pieces: ["Success and failure versions", "The full history of one release", "A link to the log file"] },
  { name: "Table columns", view: "releases", does: "Each person sees the columns they work with.", pieces: ["Pickers for releases, songs and artists", "Search inside the picker", "Apply, so the table does not jump"] },
  { name: "Videos", view: "videos", does: "Cards with the codes of the video and its song.", pieces: ["Select many and download", "Filters by type", "Codes on the card, the rest on hover"] },
  { name: "Home", view: "home", does: "What needs attention first thing in the morning.", pieces: ["Three versions, one with charts"] },
  { name: "Monitoring", view: "monitoring", does: "Songs that other channels use, and what was decided.", pieces: ["Add and edit a report", "Filters, import and export", "Delete one or many"] },
  { name: "Role names per store", view: "contributors", does: "A writer is a “lyricist” in one store and “lyrics” in another.", pieces: ["Choose a store, then edit in a table", "Import from a file"] },
  { name: "Update many songs", view: "releases", does: "Replace files on a group of songs at once.", pieces: ["Tabs for what worked and what failed", "The reason stays with each row"] },
  { name: "Store settings", view: "stores", does: "How each store wants its packages.", pieces: ["Four tabs in place of one long form"] },
];

export const CODE_ONLY = "search with many words, moving the old data, the files for Apple, and direct delivery";

export const DECISIONS = [
  { topic: "Custom fields on an artist", dropped: "A separate section at the bottom of the page.", kept: "Inside the artist details, with Show all when there are more than eight." },
  { topic: "Choosing columns", dropped: "Switches that change the table while you click.", kept: "Tick, then Apply. The table moves once, when you ask it to." },
  { topic: "Kinds of change in the audit log", dropped: "Colored tags on every row.", kept: "A dot and a word. On a page of a hundred rows, quiet wins." },
  { topic: "Notes on a release", dropped: "A table with one long cell.", kept: "A paragraph with a name and a date, because that is what a note is." },
  { topic: "Start import, while files upload", dropped: "Two main buttons next to each other.", kept: "Start stays locked until the upload ends. There is one thing to do at a time." },
];

export const YEARS = [
  { year: "2021", title: "The first version", text: "Artists, releases, rights and users. A simple library with a big banner on top." },
  { year: "2023 to 2025", title: "Daily work arrives", text: "Clear status in the tables, a video player, alerts and shared files. I designed them one request at a time." },
  { year: "2026", title: "Phase three", text: "26 points from one client meeting, 15 modules, and one shared system under all of them." },
];

export const MISTAKES = [
  { title: "A script turned the lines black", text: "I used a script to connect old colors to the design system. It also changed 796 borders and dividers to black. I restored them, and repaired 217 more the next day." },
  { title: "The menu was a copy on every screen", text: "Five versions of the same menu lived in the file. One shared menu on about 95 screens fixed it. I should have made it on day one." },
  { title: "Some answers are still missing", text: "What happens when someone deletes a revenue file that was already counted? I drew the warning, but the rule belongs to the client. The open questions went to the business analyst, so no developer had to guess." },
];
