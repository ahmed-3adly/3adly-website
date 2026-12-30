import type { LineKey } from "./lines";

export interface MatchSide {
  id: string;
  label: string;
  meta: string;
  cents: number;
}

export interface Signal {
  label: string;
  detail: string;
  isPassed: boolean;
}

export interface Match {
  id: string;
  reconciliationId: string;
  line: LineKey;
  title: string;
  relation: string;
  confidence?: number;
  advice: string;
  /** Records from Source A and Source B of the reconciliation. */
  a: MatchSide[];
  b: MatchSide[];
  /** A fee or an exchange difference that closes the gap. It gets its own ledger entry. */
  gap?: MatchSide;
  signals: Signal[];
}

/** Invented sample data. */
export const MATCHES: Match[] = [
  {
    id: "grouped", reconciliationId: "cards-operating", line: "cards", title: "Three payouts, one deposit", relation: "3 to 1", confidence: 94, advice: "Everything fits",
    a: [
      { id: "p1", label: "Payout 2041", meta: "12 Dec", cents: 2140000 },
      { id: "p2", label: "Payout 2042", meta: "13 Dec", cents: 1835000 },
      { id: "p3", label: "Payout 2043", meta: "13 Dec", cents: 850000 },
    ],
    b: [{ id: "b1", label: "Deposit", meta: "14 Dec", cents: 4825000 }],
    signals: [
      { label: "Same batch", detail: "All three payouts carry SB-1214", isPassed: true },
      { label: "Dates fit", detail: "Within the 2-day settlement window", isPassed: true },
      { label: "Known pattern", detail: "This provider groups payouts at the weekend", isPassed: true },
    ],
  },
  {
    id: "fee", reconciliationId: "cards-operating", line: "cards", title: "The deposit is $390 short", relation: "1 to 1, with a fee", confidence: 91, advice: "Check the fee first",
    a: [{ id: "p4", label: "Payout 2044", meta: "14 Dec", cents: 1300000 }],
    b: [{ id: "b2", label: "Deposit", meta: "15 Dec", cents: 1261000 }],
    gap: { id: "f1", label: "Card fee", meta: "3%", cents: 39000 },
    signals: [
      { label: "Same batch", detail: "Both sides carry SB-1215", isPassed: true },
      { label: "Dates fit", detail: "One day apart", isPassed: true },
      { label: "Fee explains the gap", detail: "$390.00 is exactly 3% of $13,000.00", isPassed: true },
    ],
  },
  {
    id: "wallet", reconciliationId: "wallet-collections", line: "app", title: "Wallet payout, less 2%", relation: "1 to 1, with a fee", confidence: 92, advice: "Check the fee first",
    a: [{ id: "p5", label: "Payout WP-311", meta: "15 Dec", cents: 520000 }],
    b: [{ id: "b3", label: "Deposit", meta: "16 Dec", cents: 509600 }],
    gap: { id: "f2", label: "Wallet fee", meta: "2%", cents: 10400 },
    signals: [
      { label: "Same reference", detail: "The deposit note says WP-311", isPassed: true },
      { label: "Dates fit", detail: "One day apart", isPassed: true },
      { label: "Fee explains the gap", detail: "$104.00 is exactly 2% of $5,200.00", isPassed: true },
    ],
  },
  {
    id: "euro", reconciliationId: "invoices-euro", line: "invoices", title: "Paid in another currency", relation: "1 to 1, EUR to USD", confidence: 90, advice: "Check the rate first",
    a: [{ id: "p6", label: "Invoice 91", meta: "4 Dec", cents: 320000 }],
    b: [{ id: "b4", label: "€2,920.00", meta: "14 Dec, at 1.0796", cents: 315243 }],
    gap: { id: "f3", label: "Exchange rate", meta: "EUR to USD", cents: 4757 },
    signals: [
      { label: "Same reference", detail: "The deposit note says INV-91", isPassed: true },
      { label: "Rate agrees", detail: "€2,920.00 at 1.0796 is $3,152.43", isPassed: true },
      { label: "Dates are far apart", detail: "The customer paid after ten days", isPassed: false },
    ],
  },
  {
    id: "partial", reconciliationId: "invoices-collections", line: "invoices", title: "Paid in part", relation: "1 to 1, partial", confidence: 88, advice: "Keep the rest open",
    a: [{ id: "p7", label: "Invoice 84", meta: "2 Dec", cents: 950000 }],
    b: [{ id: "b5", label: "Deposit", meta: "14 Dec", cents: 600000 }],
    signals: [
      { label: "Same reference", detail: "The deposit note says INV-84", isPassed: true },
      { label: "Known customer", detail: "Oak Street pays in parts", isPassed: true },
      { label: "Amounts differ", detail: "$3,500.00 is still owed", isPassed: false },
    ],
  },
  {
    id: "weak", reconciliationId: "invoices-collections", line: "invoices", title: "Same amount, little else", relation: "1 to 1", confidence: 62, advice: "Look closely",
    a: [{ id: "p8", label: "Invoice 79", meta: "7 Dec", cents: 72000 }],
    b: [{ id: "b6", label: "Deposit", meta: "16 Dec", cents: 72000 }],
    signals: [
      { label: "No shared reference", detail: "The deposit note says INV-88", isPassed: false },
      { label: "Dates are far apart", detail: "Nine days, outside the 2-day window", isPassed: false },
      { label: "Amounts agree", detail: "Both sides are $720.00", isPassed: true },
    ],
  },
  {
    id: "duplicate", reconciliationId: "orders-cards", line: "cards", title: "Two orders, one charge", relation: "2 to 1", confidence: 71, advice: "One order may be a duplicate",
    a: [
      { id: "p9", label: "Order 7719", meta: "15 Dec, 14:02", cents: 12900 },
      { id: "p10", label: "Order 7720", meta: "15 Dec, 14:03", cents: 12900 },
    ],
    b: [{ id: "b7", label: "Card charge", meta: "15 Dec, 14:03", cents: 12900 }],
    signals: [
      { label: "Same customer", detail: "Same card and same address", isPassed: true },
      { label: "One minute apart", detail: "The customer may have pressed twice", isPassed: true },
      { label: "Amounts differ", detail: "Two orders of $129.00, one charge", isPassed: false },
    ],
  },
  {
    id: "till", reconciliationId: "till-cards", line: "shop", title: "The till is $24 over", relation: "1 to 1", confidence: 79, advice: "Ask the shop",
    a: [{ id: "p11", label: "Till close", meta: "12 Dec", cents: 128400 }],
    b: [{ id: "b8", label: "Card batch", meta: "12 Dec", cents: 126000 }],
    signals: [
      { label: "Same day", detail: "Both sides are from 12 Dec", isPassed: true },
      { label: "Same terminal", detail: "Terminal 2 on both sides", isPassed: true },
      { label: "Amounts differ", detail: "No fee or refund equals $24.00", isPassed: false },
    ],
  },
  {
    id: "app", reconciliationId: "app-wallet", line: "app", title: "$85 is not in the wallet", relation: "1 to 1", confidence: 74, advice: "Look for a cancelled order",
    a: [{ id: "p12", label: "App orders", meta: "13 Dec", cents: 214000 }],
    b: [{ id: "b9", label: "Wallet payments", meta: "13 Dec", cents: 205500 }],
    signals: [
      { label: "Same day", detail: "Both sides are from 13 Dec", isPassed: true },
      { label: "One payment missing", detail: "Order A-618 has no wallet payment", isPassed: false },
      { label: "Amounts differ", detail: "Order A-618 is $85.00", isPassed: false },
    ],
  },
  {
    id: "unknown", reconciliationId: "collections-ledger", line: "unknown", title: "Nothing explains this deposit", relation: "No match", advice: "Find who sent it",
    a: [{ id: "p13", label: "Deposit", meta: "12 Dec", cents: 215000 }],
    b: [],
    signals: [
      { label: "No reference", detail: "The deposit note is empty", isPassed: false },
      { label: "No similar amount", detail: "Checked invoices, payouts and orders", isPassed: false },
      { label: "Unknown sender", detail: "First deposit from this account", isPassed: false },
    ],
  },
];

const sum = (sides: MatchSide[]) => sides.reduce((total, { cents }) => total + cents, 0);

/** People pick records on the side that has more of them. */
export const getPickSide = ({ a, b }: Match) => (b.length > a.length ? "b" : "a");

/** Difference is positive when Source A holds more than Source B explains. */
export function getTotals({ a, b, gap }: Match, excludedIds: string[]) {
  const isIncluded = ({ id }: MatchSide) => !excludedIds.includes(id);
  const [aCents, bCents] = [sum(a.filter(isIncluded)), sum(b.filter(isIncluded))];
  return { aCents, bCents, differenceCents: aCents - bCents - (gap?.cents ?? 0) };
}
