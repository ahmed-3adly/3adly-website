import { getMatchedCount, getSource, type Reconciliation } from "./network";

/** Default confidence limits. Between the two, a person decides. */
export const LIMITS = { matched: 95, exception: 60 };

/** Sample share of matches that each rule finds. The first rule takes the rest. */
const SHARES = { grouped: 0.18, fee: 0.095, currency: 0.3 };
const MS_PER_MATCH = { reference: 0.15, other: 2.4 };

export interface RuleResult {
  id: string;
  /** Equal references need no AI. Everything else does. */
  isAi: boolean;
  name: string;
  detail: string;
  matched: number;
  milliseconds: number;
}

export function getRuleResults(reconciliation: Reconciliation): RuleResult[] {
  const { a, feeCents, currencyCents } = reconciliation;
  const matched = getMatchedCount(reconciliation);
  const extras = [
    { id: "grouped", name: "Grouped payments", detail: "Several payouts add up to one deposit", isUsed: getSource(a).category === "Payment provider", share: SHARES.grouped },
    { id: "fee", name: "Known fee", detail: "The gap equals a fee you confirmed", isUsed: feeCents > 0, share: SHARES.fee },
    { id: "currency", name: "Exchange rate", detail: "Equal after conversion at the day’s rate", isUsed: currencyCents > 0, share: SHARES.currency },
  ].filter(({ isUsed }) => isUsed).map(({ id, name, detail, share }) => {
    const count = Math.round(matched * share);
    return { id, isAi: true, name, detail, matched: count, milliseconds: Math.round(count * MS_PER_MATCH.other) };
  });
  const rest = matched - extras.reduce((sum, rule) => sum + rule.matched, 0);
  return [{ id: "reference", isAi: false, name: "Same reference", detail: "Both sources carry the same ID", matched: rest, milliseconds: Math.round(rest * MS_PER_MATCH.reference) }, ...extras];
}

/** What usually makes two kinds of source disagree. */
export function getExpectedDifferences(a: string, b: string): string {
  const [first, second] = [getSource(a), getSource(b)];
  const categories = [first.category, second.category];
  const currency = first.currency === second.currency ? "" : " One side is in euros, so the exchange rate counts too.";
  if (categories.every((category) => category === "Bank")) return `Expect transfers between your own accounts.${currency}`;
  if (categories.includes("Internal ledger")) return "These two should agree to the cent. Any gap is a missing entry.";
  if (categories.includes("Payment provider") && categories.includes("Bank")) return `Expect fees, several payouts in one deposit, and a delay of 1 to 2 days.${currency}`;
  if (categories.includes("Bank")) return `Expect late and partial payments.${currency}`;
  return "Expect refunds, cancelled sales and duplicates.";
}
