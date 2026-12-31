export const TEAMS = ["Catalog", "Delivery", "Finance", "Admin"] as const;
export type Team = (typeof TEAMS)[number];

export const RIGHTS = ["See", "Add", "Edit", "Delete"] as const;
export type Right = (typeof RIGHTS)[number];

export const AREAS = ["Catalog", "Deliveries", "Revenue", "Monitoring", "Drive", "Settings", "Audit log"] as const;
export type Area = (typeof AREAS)[number];

export type Permissions = Record<Team, Record<Area, Right[]>>;

const ALL: Right[] = [...RIGHTS];
const SEE: Right[] = ["See"];

export const PERMISSIONS: Permissions = {
  Catalog: { Catalog: ALL, Deliveries: SEE, Revenue: [], Monitoring: SEE, Drive: ["See", "Add", "Edit"], Settings: SEE, "Audit log": SEE },
  Delivery: { Catalog: SEE, Deliveries: ALL, Revenue: [], Monitoring: ["See", "Add", "Edit"], Drive: SEE, Settings: [], "Audit log": SEE },
  Finance: { Catalog: SEE, Deliveries: SEE, Revenue: ALL, Monitoring: SEE, Drive: SEE, Settings: [], "Audit log": SEE },
  Admin: { Catalog: ALL, Deliveries: ALL, Revenue: ALL, Monitoring: ALL, Drive: ALL, Settings: ALL, "Audit log": SEE },
};

/** Nobody can edit what they cannot see: adding a right adds "See", and losing "See" loses the rest. */
export function toggleRight(rights: Right[], right: Right) {
  if (!rights.includes(right)) return RIGHTS.filter((name) => name === "See" || name === right || rights.includes(name));
  return right === "See" ? [] : rights.filter((name) => name !== right);
}
