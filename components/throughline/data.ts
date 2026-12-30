import type { LineKey } from "./lines";
import type { Status } from "./StatusMark";

/** Every name and amount in this file is invented sample data. */

export interface Account {
  id: string;
  name: string;
  type: "Debit" | "Credit";
  /** Ids of the data sources that post to this account. */
  fedBy: string[];
  cents: number;
  transactions: number;
  status: Status;
}

/** Transactions before this date are imported, but not posted. */
export const BALANCE_DATE = "1 Jan 2026";

export const ACCOUNT_GROUPS: { name: string; accounts: Account[] }[] = [
  { name: "Bank accounts", accounts: [
    { id: "1010", name: "Operating account", type: "Debit", fedBy: ["operating"], cents: 41268040, transactions: 1311, status: "active" },
    { id: "1020", name: "Collections account", type: "Debit", fedBy: ["collections"], cents: 12904410, transactions: 736, status: "active" },
    { id: "1030", name: "Euro account", type: "Debit", fedBy: ["euro"], cents: 5617290, transactions: 34, status: "active" },
    { id: "1040", name: "Old store account", type: "Debit", fedBy: [], cents: 0, transactions: 0, status: "inactive" },
  ] },
  { name: "Money on the way", accounts: [
    { id: "1110", name: "Card clearing", type: "Debit", fedBy: ["cards"], cents: 975000, transactions: 1240, status: "active" },
    { id: "1120", name: "Wallet clearing", type: "Debit", fedBy: ["wallet"], cents: 375050, transactions: 850, status: "active" },
  ] },
  { name: "Liabilities", accounts: [
    { id: "2010", name: "Refunds owed", type: "Credit", fedBy: ["orders", "app"], cents: 370000, transactions: 26, status: "active" },
    { id: "2020", name: "Sales tax", type: "Credit", fedBy: ["orders", "till", "app"], cents: 1050000, transactions: 118, status: "active" },
  ] },
  { name: "Revenue", accounts: [
    { id: "4010", name: "Sales, online", type: "Credit", fedBy: ["orders"], cents: 241150040, transactions: 1104, status: "active" },
    { id: "4020", name: "Sales, app", type: "Credit", fedBy: ["app"], cents: 88412700, transactions: 862, status: "active" },
    { id: "4030", name: "Sales, wholesale", type: "Credit", fedBy: ["invoices"], cents: 77250000, transactions: 127, status: "active" },
    { id: "4040", name: "Sales, shop", type: "Credit", fedBy: ["till"], cents: 10364500, transactions: 188, status: "active" },
  ] },
  { name: "Expenses", accounts: [
    { id: "6010", name: "Card fees", type: "Debit", fedBy: ["cards"], cents: 6955210, transactions: 1240, status: "active" },
    { id: "6020", name: "Wallet fees", type: "Debit", fedBy: ["wallet"], cents: 1768250, transactions: 850, status: "active" },
    { id: "6030", name: "Exchange differences", type: "Debit", fedBy: ["euro"], cents: 118420, transactions: 31, status: "active" },
    { id: "6040", name: "Delivery", type: "Debit", fedBy: ["invoices"], cents: 1238860, transactions: 74, status: "active" },
  ] },
];

export interface Transaction {
  id: string;
  line?: LineKey;
  date: string;
  description: string;
  account: string;
  counterAccount: string;
  type: "Debit" | "Credit";
  currency: "USD" | "EUR";
  netCents: number;
  feeCents: number;
  feeAccount?: string;
  source: string;
  reference: string;
  batch: string;
  confidence?: number;
  status: Status;
}

export const TRANSACTIONS: Transaction[] = [
  { id: "txn_9f21c4", line: "invoices", date: "16 Dec", description: "Deposit, invoice 88", account: "Collections account", counterAccount: "Sales, wholesale", type: "Debit", currency: "USD", netCents: 72000, feeCents: 0, source: "Invoices", reference: "INV-88", batch: "None", confidence: 62, status: "review" },
  { id: "txn_8d40aa", line: "app", date: "16 Dec", description: "Wallet payout", account: "Collections account", counterAccount: "Wallet clearing", type: "Debit", currency: "USD", netCents: 509600, feeCents: 10400, feeAccount: "Wallet fees", source: "Mobile wallet", reference: "WP-311", batch: "None", confidence: 92, status: "review" },
  { id: "txn_81be07", line: "cards", date: "15 Dec", description: "Card settlement", account: "Operating account", counterAccount: "Card clearing", type: "Debit", currency: "USD", netCents: 1261000, feeCents: 39000, feeAccount: "Card fees", source: "Card provider", reference: "ST-7741", batch: "SB-1215", confidence: 91, status: "review" },
  { id: "txn_7c3d90", line: "cards", date: "14 Dec", description: "Grouped card deposit", account: "Operating account", counterAccount: "Card clearing", type: "Debit", currency: "USD", netCents: 4825000, feeCents: 0, source: "Card provider", reference: "ST-7735", batch: "SB-1214", confidence: 94, status: "review" },
  { id: "txn_70b6e2", line: "invoices", date: "14 Dec", description: "Invoice 91, paid in euros", account: "Euro account", counterAccount: "Sales, wholesale", type: "Debit", currency: "EUR", netCents: 315243, feeCents: 4757, feeAccount: "Exchange differences", source: "Invoices", reference: "INV-91", batch: "None", confidence: 90, status: "review" },
  { id: "txn_6aa812", line: "invoices", date: "14 Dec", description: "Wholesale, Oak Street", account: "Collections account", counterAccount: "Sales, wholesale", type: "Debit", currency: "USD", netCents: 600000, feeCents: 0, source: "Invoices", reference: "INV-84", batch: "None", confidence: 88, status: "partial" },
  { id: "txn_5d10fe", line: "cards", date: "13 Dec", description: "Card settlement", account: "Operating account", counterAccount: "Card clearing", type: "Debit", currency: "USD", netCents: 873000, feeCents: 27000, feeAccount: "Card fees", source: "Card provider", reference: "ST-7730", batch: "SB-1213", confidence: 100, status: "matched" },
  { id: "txn_52c7a9", date: "13 Dec", description: "Courier invoice", account: "Operating account", counterAccount: "Delivery", type: "Credit", currency: "USD", netCents: 184250, feeCents: 0, source: "Invoices", reference: "BILL-310", batch: "None", confidence: 100, status: "matched" },
  { id: "txn_4e08b3", line: "unknown", date: "12 Dec", description: "Unknown transfer", account: "Collections account", counterAccount: "Not set", type: "Debit", currency: "USD", netCents: 215000, feeCents: 0, source: "Collections account", reference: "None", batch: "None", status: "exception" },
  { id: "txn_3b92e1", line: "cards", date: "11 Dec", description: "Refund, order 7702", account: "Operating account", counterAccount: "Refunds owed", type: "Credit", currency: "USD", netCents: 12900, feeCents: 0, source: "Online orders", reference: "RF-7702", batch: "None", confidence: 100, status: "matched" },
];

export const MONTHS = [
  { month: "Jan", in: 312, out: 268 }, { month: "Feb", in: 298, out: 255 }, { month: "Mar", in: 341, out: 290 },
  { month: "Apr", in: 356, out: 301 }, { month: "May", in: 372, out: 322 }, { month: "Jun", in: 389, out: 341 },
  { month: "Jul", in: 410, out: 352 }, { month: "Aug", in: 388, out: 361 }, { month: "Sep", in: 452, out: 384 },
  { month: "Oct", in: 470, out: 402 }, { month: "Nov", in: 612, out: 498 }, { month: "Dec", in: 540, out: 431 },
];
