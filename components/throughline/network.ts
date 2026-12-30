import type { LineId } from "./lines";
import type { Status } from "./StatusMark";

/** Every name and amount in this file is invented sample data for one week. */

export const ZONES = [
  { id: "records", name: "Sales records" },
  { id: "providers", name: "Payment providers" },
  { id: "banks", name: "Bank accounts" },
  { id: "books", name: "Ledger" },
] as const;

export type ZoneId = (typeof ZONES)[number]["id"];
export type Category = "Database" | "File" | "ERP" | "Payment provider" | "Bank" | "Internal ledger";

export interface Source {
  id: string;
  name: string;
  zone: ZoneId;
  category: Category;
  connection: "Online" | "API" | "File upload";
  frequency: string;
  sync: string;
  currency: "USD" | "EUR";
  rows: number;
  /** What this source says the week was worth, shown in dollars. */
  reportedCents: number;
  account: string;
  status: Status;
}

export const SOURCES: Source[] = [
  { id: "orders", name: "Online orders", zone: "records", category: "Database", connection: "Online", frequency: "Every hour", sync: "12 minutes ago", currency: "USD", rows: 1104, reportedCents: 9524227, account: "Sales, online", status: "active" },
  { id: "till", name: "Shop till", zone: "records", category: "File", connection: "File upload", frequency: "By hand", sync: "14 Dec, 09:12", currency: "USD", rows: 188, reportedCents: 389000, account: "Sales, shop", status: "active" },
  { id: "app", name: "App orders", zone: "records", category: "Database", connection: "API", frequency: "Live", sync: "Just now", currency: "USD", rows: 862, reportedCents: 3126000, account: "Sales, app", status: "active" },
  { id: "invoices", name: "Invoices", zone: "records", category: "ERP", connection: "API", frequency: "Every day", sync: "Today, 05:30", currency: "USD", rows: 127, reportedCents: 2656000, account: "Sales, wholesale", status: "active" },
  { id: "cards", name: "Card provider", zone: "providers", category: "Payment provider", connection: "Online", frequency: "Every hour", sync: "14 minutes ago", currency: "USD", rows: 1240, reportedCents: 9854627, account: "Card clearing", status: "active" },
  { id: "wallet", name: "Mobile wallet", zone: "providers", category: "Payment provider", connection: "API", frequency: "Every 12 hours", sync: "Today, 06:00", currency: "USD", rows: 850, reportedCents: 3056500, account: "Wallet clearing", status: "active" },
  { id: "operating", name: "Operating account", zone: "banks", category: "Bank", connection: "Online", frequency: "Every 12 hours", sync: "Today, 05:58", currency: "USD", rows: 1311, reportedCents: 8614000, account: "Operating account", status: "active" },
  { id: "collections", name: "Collections account", zone: "banks", category: "Bank", connection: "Online", frequency: "Every 12 hours", sync: "Today, 05:58", currency: "USD", rows: 736, reportedCents: 4083320, account: "Collections account", status: "active" },
  { id: "euro", name: "Euro account", zone: "banks", category: "Bank", connection: "Online", frequency: "Every day", sync: "15 Dec, 06:02", currency: "EUR", rows: 34, reportedCents: 970043, account: "Euro account", status: "attention" },
  { id: "ledger", name: "General ledger", zone: "books", category: "Internal ledger", connection: "Online", frequency: "Live", sync: "Just now", currency: "USD", rows: 2081, reportedCents: 13452363, account: "All accounts", status: "active" },
];

export interface Reconciliation {
  id: string;
  /** Source ids. Any source can be compared with any other. */
  a: string;
  b: string;
  lines: LineId[];
  total: number;
  review: number;
  partial: number;
  exception: number;
  saysCents: number;
  feeCents: number;
  onTheWayCents: number;
  currencyCents: number;
  unexplainedCents: number;
  frequency: string;
  lastRun: string;
}

export const RECONCILIATIONS: Reconciliation[] = [
  { id: "orders-cards", a: "orders", b: "cards", lines: ["cards"], total: 1104, review: 6, partial: 1, exception: 2, saysCents: 9524227, feeCents: 0, onTheWayCents: 39300, currencyCents: 0, unexplainedCents: 12900, frequency: "Every day", lastRun: "Today, 06:01" },
  { id: "till-cards", a: "till", b: "cards", lines: ["shop"], total: 188, review: 3, partial: 0, exception: 1, saysCents: 389000, feeCents: 0, onTheWayCents: 4000, currencyCents: 0, unexplainedCents: 2400, frequency: "After each upload", lastRun: "14 Dec, 09:14" },
  { id: "cards-operating", a: "cards", b: "operating", lines: ["cards", "shop"], total: 1240, review: 38, partial: 21, exception: 12, saysCents: 9854627, feeCents: 265627, onTheWayCents: 850000, currencyCents: 0, unexplainedCents: 125000, frequency: "Every day", lastRun: "Today, 06:00" },
  { id: "app-wallet", a: "app", b: "wallet", lines: ["app"], total: 862, review: 8, partial: 2, exception: 2, saysCents: 3126000, feeCents: 0, onTheWayCents: 61000, currencyCents: 0, unexplainedCents: 8500, frequency: "Every 12 hours", lastRun: "Today, 06:03" },
  { id: "wallet-collections", a: "wallet", b: "collections", lines: ["app"], total: 640, review: 11, partial: 4, exception: 3, saysCents: 3056500, feeCents: 61130, onTheWayCents: 351000, currencyCents: 0, unexplainedCents: 24050, frequency: "Every 12 hours", lastRun: "Today, 06:04" },
  { id: "invoices-collections", a: "invoices", b: "collections", lines: ["invoices"], total: 96, review: 4, partial: 2, exception: 1, saysCents: 1670000, feeCents: 0, onTheWayCents: 350000, currencyCents: 0, unexplainedCents: 72000, frequency: "Every week", lastRun: "14 Dec, 06:00" },
  { id: "invoices-euro", a: "invoices", b: "euro", lines: ["invoices"], total: 31, review: 3, partial: 1, exception: 1, saysCents: 986000, feeCents: 0, onTheWayCents: 0, currencyCents: 4757, unexplainedCents: 11200, frequency: "Every week", lastRun: "14 Dec, 06:00" },
  { id: "operating-ledger", a: "operating", b: "ledger", lines: ["cards", "shop"], total: 1311, review: 0, partial: 0, exception: 0, saysCents: 8614000, feeCents: 0, onTheWayCents: 0, currencyCents: 0, unexplainedCents: 0, frequency: "Every day", lastRun: "Today, 06:05" },
  { id: "collections-ledger", a: "collections", b: "ledger", lines: ["app", "invoices"], total: 736, review: 2, partial: 0, exception: 1, saysCents: 4083320, feeCents: 0, onTheWayCents: 0, currencyCents: 0, unexplainedCents: 215000, frequency: "Every day", lastRun: "Today, 06:05" },
  { id: "euro-ledger", a: "euro", b: "ledger", lines: ["invoices"], total: 34, review: 0, partial: 0, exception: 0, saysCents: 970043, feeCents: 0, onTheWayCents: 0, currencyCents: 0, unexplainedCents: 0, frequency: "Every day", lastRun: "15 Dec, 06:05" },
];

export const MAIN_RECONCILIATION_ID = "cards-operating";

export const getSource = (id: string) => SOURCES.find((source) => source.id === id) ?? SOURCES[0];
export const getReconciliation = (id: string) => RECONCILIATIONS.find((reconciliation) => reconciliation.id === id) ?? RECONCILIATIONS[0];
export const findPair = (first: string, second: string) => RECONCILIATIONS.find(({ a, b }) => (a === first && b === second) || (a === second && b === first));
export const getName = ({ a, b }: Pick<Reconciliation, "a" | "b">) => `${getSource(a).name} : ${getSource(b).name}`;
export const getOpenCount = ({ review, partial, exception }: Reconciliation) => review + partial + exception;
export const getMatchedCount = (reconciliation: Reconciliation) => reconciliation.total - getOpenCount(reconciliation);
/** What Source B says once every difference is taken off Source A. */
export const getOtherSideCents = ({ saysCents, feeCents, onTheWayCents, currencyCents, unexplainedCents }: Reconciliation) =>
  saysCents - feeCents - onTheWayCents - currencyCents - unexplainedCents;
export const getTotal = (pick: (reconciliation: Reconciliation) => number) => RECONCILIATIONS.reduce((sum, reconciliation) => sum + pick(reconciliation), 0);
