import { AUDIT, YOU, type AuditEntry } from "./audit";
import { ARTISTS, RELEASES, type Artist, type Release } from "./catalog";
import { DELIVERIES, type Delivery } from "./deliveries";
import { CUSTOM_FIELDS, type CustomField } from "./fields";
import { LISTS, type Lists } from "./lists";
import { PERMISSIONS, type Permissions } from "./permissions";
import { REPORTS, type Report } from "./reports";
import { ROLE_NAMES, type RoleName } from "./roles";
import { TABLE_ROWS, type TableRows } from "./tables";
import { VIDEOS, type Video } from "./videos";

export interface Desk {
  releases: Release[];
  artists: Artist[];
  videos: Video[];
  deliveries: Delivery[];
  fields: CustomField[];
  lists: Lists;
  roles: RoleName[];
  tables: TableRows;
  permissions: Permissions;
  reports: Report[];
  audit: AuditEntry[];
}

export const FIRST_DESK: Desk = { releases: RELEASES, artists: ARTISTS, videos: VIDEOS, deliveries: DELIVERIES, fields: CUSTOM_FIELDS, lists: LISTS, roles: ROLE_NAMES, tables: TABLE_ROWS, permissions: PERMISSIONS, reports: REPORTS, audit: AUDIT };

export const JUST_NOW = "Just now";

/** Every change a person makes is written to the audit log here, so no screen can forget it. */
export function withEntry(desk: Desk, entry: Omit<AuditEntry, "id" | "who" | "when">): Desk {
  return { ...desk, audit: [{ ...entry, id: `a${desk.audit.length + 1}`, who: YOU, when: JUST_NOW }, ...desk.audit] };
}

export function find<Item extends { id: string }>(items: Item[], id: string) {
  const item = items.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`Nothing on the desk has the id ${id}`);
  return item;
}

/** Replaces the item with the same id, or puts a new one first. */
export function putItem<Item extends { id: string }>(items: Item[], item: Item) {
  return items.some(({ id }) => id === item.id) ? items.map((current) => (current.id === item.id ? item : current)) : [item, ...items];
}

/** The log only grows, so its length gives an id nobody has used. */
export function getNewId(desk: Desk) {
  return `new-${desk.audit.length + 1}`;
}

export function getSongCodes(desk: Desk) {
  return [...desk.releases.flatMap(({ tracks }) => tracks), ...desk.videos].map(({ isrc }) => isrc);
}
