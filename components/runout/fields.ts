export const ENTITIES = ["Releases", "Tracks", "Artists", "Contributors", "Ownership"] as const;
export type Entity = (typeof ENTITIES)[number];

export const FIELD_TYPES = ["Text", "Number", "Date", "Link", "List"] as const;
export type FieldType = (typeof FIELD_TYPES)[number];

export interface CustomField {
  id: string;
  entity: Entity;
  name: string;
  type: FieldType;
  isRequired: boolean;
  options: string[];
  /** Records that already hold a value. */
  used: number;
}

export const BUILT_IN_FIELDS: Record<Entity, string[]> = {
  Releases: ["English name", "Arabic name", "Release type", "UPC"],
  Tracks: ["English name", "Arabic name", "ISRC", "Track format"],
  Artists: ["English name", "Arabic name", "Artist code", "Country"],
  Contributors: ["English name", "Arabic name", "Role", "Country"],
  Ownership: ["Owner", "Share", "Territory", "End date"],
};

export const CUSTOM_FIELDS: CustomField[] = [
  { id: "f1", entity: "Artists", name: "Artist link", type: "Link", isRequired: false, options: [], used: 18 },
  { id: "f2", entity: "Artists", name: "Artist manager", type: "Text", isRequired: true, options: [], used: 24 },
  { id: "f3", entity: "Releases", name: "Mood", type: "List", isRequired: false, options: ["Calm", "Dance", "Sad"], used: 9 },
  { id: "f4", entity: "Tracks", name: "Studio", type: "Text", isRequired: false, options: [], used: 0 },
];
