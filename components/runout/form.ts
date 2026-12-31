import type { AuditEntry } from "./audit";
import type { CustomValues } from "./catalog";
import type { CustomField, Entity } from "./fields";

export type Change = AuditEntry["changes"][number];
export type FormValues = Record<string, string>;

export interface FormField {
  id: string;
  label: string;
  type?: "text" | "date" | "number" | "url";
  /** With options the field is a list to choose from. */
  options?: string[];
  isRequired?: boolean;
  isArabic?: boolean;
  help?: string;
  suggestion?: { label: string; value: string };
  /** Returns what is wrong, or null. */
  check?: (value: string) => string | null;
}

const EMPTY = "Empty";
const INPUT_TYPES = { Text: "text", Number: "number", Date: "date", Link: "url", List: "text" } as const;

/** The fields a team added, ready for a form. */
export function toFormFields(fields: CustomField[], entity: Entity): FormField[] {
  return fields.filter((field) => field.entity === entity).map(({ id, name, type, isRequired, options }) => ({ id, label: name, type: INPUT_TYPES[type], isRequired, options: type === "List" ? ["", ...options] : undefined }));
}

export function pickCustom(values: FormValues, fields: CustomField[], entity: Entity): CustomValues {
  return Object.fromEntries(fields.filter((field) => field.entity === entity && values[field.id]).map(({ id }) => [id, values[id]]));
}

export function getProblems(fields: FormField[], values: FormValues) {
  const found = fields.map(({ id, label, isRequired, check }): [string, string | null] => {
    const value = (values[id] ?? "").trim();
    if (!value) return [id, isRequired ? `${label} is empty.` : null];
    return [id, check?.(value) ?? null];
  });
  return Object.fromEntries(found.filter((entry): entry is [string, string] => entry[1] !== null));
}

export function getChanges(fields: FormField[], before: FormValues, after: FormValues): Change[] {
  return fields.filter(({ id }) => (before[id] ?? "") !== (after[id] ?? "")).map(({ id, label }) => ({ field: label, before: before[id] || EMPTY, after: after[id] || EMPTY }));
}
