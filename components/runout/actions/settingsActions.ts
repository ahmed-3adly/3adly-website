import { find, getNewId, putItem, withEntry, type Desk } from "../desk";
import type { CustomField } from "../fields";
import type { Change } from "../form";
import type { ListId } from "../lists";
import type { Area, Right, Team } from "../permissions";
import type { DeskAction } from "../reduceDesk";
import type { Report, ReportAction } from "../reports";
import { TABLES, type TableId } from "../tables";

export type SettingsAction =
  | { type: "save-field"; field: Omit<CustomField, "id" | "used"> & { id?: string } }
  | { type: "delete-field"; id: string }
  | { type: "decide"; id: string; action: ReportAction }
  | { type: "save-report"; report: Report; changes: Change[] }
  | { type: "delete-report"; id: string }
  | { type: "name-role"; role: string; store: string; name: string }
  | { type: "add-option"; list: ListId; option: string }
  /** Renames an option, or moves its records to another one when that name exists. */
  | { type: "replace-option"; list: ListId; from: string; to: string }
  | { type: "set-rights"; team: Team; area: Area; rights: Right[] }
  | { type: "save-row"; table: TableId; index: number | null; row: string[]; changes: Change[] }
  | { type: "delete-row"; table: TableId; index: number };

const RELEASE_KEYS = { kinds: "kind", genres: "genre", rights: "rights" } as const;
const NO_RIGHTS = "No access";

export function countUses(desk: Desk, list: ListId, option: string) {
  if (list === "videoKinds") return desk.videos.filter(({ kind }) => kind === option).length;
  return desk.releases.filter((release) => release[RELEASE_KEYS[list]] === option).length;
}

function moveRecords(desk: Desk, list: ListId, from: string, to: string): Desk {
  if (list === "videoKinds") return { ...desk, videos: desk.videos.map((video) => (video.kind === from ? { ...video, kind: to } : video)) };
  const key = RELEASE_KEYS[list];
  return { ...desk, releases: desk.releases.map((release) => (release[key] === from ? { ...release, [key]: to } : release)) };
}

function setOptions(desk: Desk, list: ListId, options: string[]): Desk {
  return { ...desk, lists: { ...desk.lists, [list]: { ...desk.lists[list], options } } };
}

function setRows(desk: Desk, table: TableId, rows: string[][]): Desk {
  return { ...desk, tables: { ...desk.tables, [table]: rows } };
}

export function reduceSettings(desk: Desk, action: DeskAction): Desk {
  switch (action.type) {
    case "save-field": {
      const before = desk.fields.find(({ id }) => id === action.field.id);
      const field = { ...action.field, id: before?.id ?? getNewId(desk), used: before?.used ?? 0 };
      const fields = before ? putItem(desk.fields, field) : [...desk.fields, field];
      return withEntry({ ...desk, fields }, { kind: before ? "Edit" : "Create", what: field.name, place: "Custom fields", changes: [{ field: `Field on ${field.entity}`, before: before ? `${before.name}, ${before.type}` : "Empty", after: `${field.name}, ${field.type}` }] });
    }
    case "delete-field": {
      const field = find(desk.fields, action.id);
      return withEntry({ ...desk, fields: desk.fields.filter(({ id }) => id !== action.id) }, { kind: "Delete", what: field.name, place: "Custom fields", changes: [{ field: `Field on ${field.entity}`, before: `${field.name}, ${field.used} values`, after: "Removed" }] });
    }
    case "decide": {
      const report = find(desk.reports, action.id);
      return withEntry({ ...desk, reports: putItem(desk.reports, { ...report, action: action.action }) }, { kind: "Edit", what: `${report.song} on ${report.platform}`, place: "Monitoring", changes: [{ field: "Decision", before: report.action, after: action.action }] });
    }
    case "save-report": {
      const { report, changes } = action;
      const isNew = !desk.reports.some(({ id }) => id === report.id);
      return withEntry({ ...desk, reports: putItem(desk.reports, report) }, { kind: isNew ? "Create" : "Edit", what: `${report.song} on ${report.platform}`, place: "Monitoring", changes });
    }
    case "delete-report": {
      const { song, platform, channel } = find(desk.reports, action.id);
      return withEntry({ ...desk, reports: desk.reports.filter(({ id }) => id !== action.id) }, { kind: "Delete", what: `${song} on ${platform}`, place: "Monitoring", changes: [{ field: "Report", before: `${song}, ${channel}`, after: "Removed" }] });
    }
    case "name-role": {
      const { role, store, name } = action;
      const before = desk.roles.find((item) => item.role === role)?.inStores[store] ?? "";
      const roles = desk.roles.map((item) => (item.role === role ? { ...item, inStores: { ...item.inStores, [store]: name } } : item));
      return withEntry({ ...desk, roles }, { kind: "Edit", what: role, place: "Role names", changes: [{ field: `Name at ${store}`, before: before || "Empty", after: name || "Empty" }] });
    }
    case "add-option": {
      const { name, options } = desk.lists[action.list];
      return withEntry(setOptions(desk, action.list, [...options, action.option]), { kind: "Create", what: action.option, place: "Lists", changes: [{ field: name, before: "Empty", after: action.option }] });
    }
    case "replace-option": {
      const { list, from, to } = action;
      const { name, options } = desk.lists[list];
      const isMove = options.includes(to);
      const next = isMove ? options.filter((option) => option !== from) : options.map((option) => (option === from ? to : option));
      const count = countUses(desk, list, from);
      return withEntry(moveRecords(setOptions(desk, list, next), list, from, to), { kind: isMove ? "Delete" : "Edit", what: from, place: "Lists", changes: [{ field: name, before: from, after: to }, { field: "Records that changed with it", before: "0", after: String(count) }] });
    }
    case "set-rights": {
      const { team, area, rights } = action;
      const before = desk.permissions[team][area];
      const permissions = { ...desk.permissions, [team]: { ...desk.permissions[team], [area]: rights } };
      return withEntry({ ...desk, permissions }, { kind: "Edit", what: `${team} team`, place: "Permissions", changes: [{ field: area, before: before.join(", ") || NO_RIGHTS, after: rights.join(", ") || NO_RIGHTS }] });
    }
    case "save-row": {
      const { table, index, row, changes } = action;
      const rows = desk.tables[table];
      const next = index === null ? [...rows, row] : rows.map((current, position) => (position === index ? row : current));
      return withEntry(setRows(desk, table, next), { kind: index === null ? "Create" : "Edit", what: row[0], place: TABLES[table].title, changes });
    }
    case "delete-row": {
      const { table, index } = action;
      const [name] = desk.tables[table][index];
      return withEntry(setRows(desk, table, desk.tables[table].filter((_, position) => position !== index)), { kind: "Delete", what: name, place: TABLES[table].title, changes: [{ field: TABLES[table].columns[0].label, before: name, after: "Removed" }] });
    }
    default:
      return desk;
  }
}
