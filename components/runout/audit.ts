import { toUpc } from "./codes";

export type AuditKind = "Create" | "Edit" | "Delete" | "Send" | "Take down" | "Import";

export interface AuditEntry {
  id: string;
  kind: AuditKind;
  who: string;
  what: string;
  place: string;
  when: string;
  changes: { field: string; before: string; after: string }[];
}

export const YOU = "You";
export const AUDIT: AuditEntry[] = [
  { id: "a6", kind: "Edit", who: "Omar K.", what: "El Warda El Beida", place: "Releases", when: "10 Jun, 09:12", changes: [{ field: "UPC", before: toUpc(11), after: toUpc(9) }, { field: "Language", before: "Empty", after: "Arabic" }] },
  { id: "a5", kind: "Edit", who: "Omar K.", what: "El Nil Nagashi", place: "Tracks", when: "9 Jun, 15:28", changes: [{ field: "Length", before: "6:02", after: "6:06" }] },
  { id: "a4", kind: "Send", who: "Sara M.", what: "El Warda El Beida to Spotify", place: "Deliveries", when: "8 Jun, 10:04", changes: [{ field: "Status", before: "Not sent", after: "Delivered" }] },
  { id: "a3", kind: "Delete", who: "Sara M.", what: "Demo take 2", place: "Tracks", when: "7 Jun, 17:51", changes: [{ field: "Track", before: "Demo take 2, 3:12", after: "Removed" }] },
  { id: "a2", kind: "Create", who: "Youmna A.", what: "Laila Mourad", place: "Artists", when: "5 Jun, 12:09", changes: [{ field: "Artist", before: "Empty", after: "Laila Mourad" }] },
  { id: "a1", kind: "Import", who: "Youmna A.", what: "5 releases", place: "Importer", when: "4 Jun, 14:41", changes: [{ field: "Releases", before: "0", after: "5" }] },
];
