import { TEAMS } from "./permissions";

export interface TableColumn {
  label: string;
  options?: string[];
}

export interface PlainTable {
  title: string;
  /** One record, for buttons such as "Add store". */
  one: string;
  note: string;
  columns: TableColumn[];
  rows: string[][];
}

export const ALL_TABLES = {
  contributors: { title: "Contributors", one: "person", note: "The people behind a song, and the job each one did.", columns: [{ label: "Person" }, { label: "Arabic name" }, { label: "Role", options: ["Songwriter", "Composer", "Arranger", "Producer"] }, { label: "Country" }], rows: [["Ahmed Rami", "أحمد رامي", "Songwriter", "Egypt"], ["Bechara El Khoury", "بشارة الخوري", "Songwriter", "Lebanon"], ["Zakariyya Ahmed", "زكريا أحمد", "Composer", "Egypt"], ["Hussein El Sayed", "حسين السيد", "Songwriter", "Egypt"]] },
  stores: { title: "Stores", one: "store", note: "How each store wants its packages. A new store shows up when you send a release.", columns: [{ label: "Store" }, { label: "Takes", options: ["Songs", "Songs, videos"] }, { label: "Cover", options: ["1400 px", "3000 px"] }, { label: "Package", options: ["XML and WAV", "XML and FLAC"] }, { label: "State", options: ["Connected", "Paused"] }], rows: [["Apple Music", "Songs, videos", "3000 px", "XML and WAV", "Connected"], ["Spotify", "Songs", "3000 px", "XML and FLAC", "Connected"], ["Anghami", "Songs, videos", "1400 px", "XML and WAV", "Connected"], ["Deezer", "Songs", "1400 px", "XML and FLAC", "Connected"]] },
  territories: { title: "Territories", one: "territory", note: "Groups of countries, so nobody picks them one by one.", columns: [{ label: "Territory" }, { label: "Countries" }], rows: [["Worldwide", "All countries"], ["Middle East", "17 countries"], ["Europe", "44 countries"]] },
  formats: { title: "Track formats", one: "format", note: "The audio a store can take.", columns: [{ label: "Format" }, { label: "File", options: ["WAV", "FLAC", "ADM BWF"] }, { label: "Quality" }], rows: [["Stereo", "WAV", "16 bit, 44.1 kHz"], ["Stereo, high", "FLAC", "24 bit, 96 kHz"], ["Dolby Atmos", "ADM BWF", "24 bit, 48 kHz"]] },
  drive: { title: "Drive", one: "folder", note: "Contracts, covers and masters, with the right people on each folder.", columns: [{ label: "Folder" }, { label: "Owner" }, { label: "Who can open it", options: ["Only the owner", "The team", "Everyone here"] }, { label: "Label", options: ["Private", "Artwork", "Release"] }], rows: [["Contracts 2026", "Sara M.", "Only the owner", "Private"], ["Covers, master files", "Omar K.", "Everyone here", "Artwork"], ["El Warda El Beida", "Youmna A.", "The team", "Release"]] },
  users: { title: "Users", one: "user", note: "The people on this desk. The team decides what each one can do.", columns: [{ label: "Person" }, { label: "Team", options: [...TEAMS] }, { label: "State", options: ["Active", "Invited", "Blocked"] }], rows: [["Sara M.", "Delivery", "Active"], ["Omar K.", "Catalog", "Active"], ["Youmna A.", "Admin", "Active"]] },
} satisfies Record<string, PlainTable>;

export type TableId = keyof typeof ALL_TABLES;
export type TableRows = Record<TableId, string[][]>;

export const TABLES: Record<TableId, PlainTable> = ALL_TABLES;

export const TABLE_ROWS = Object.fromEntries(Object.entries(ALL_TABLES).map(([id, { rows }]) => [id, rows])) as TableRows;
