import type { LineId } from "../lines";
import { findPair, getMatchedCount, getOpenCount, getSource, MAIN_RECONCILIATION_ID, getReconciliation } from "../network";

export interface Bank {
  id: string;
  name: string;
  detail: string;
}

export interface FirstRun {
  id: string;
  name: string;
  matched: number;
  total: number;
  open: number;
}

const HOME_BANK: Record<LineId, string> = { cards: "operating", shop: "operating", app: "collections", invoices: "euro" };
const FALLBACK_BANK: Partial<Record<LineId, string>> = { invoices: "collections" };

/** The bank that a line usually pays into, or the first one when that bank was not picked. */
export function getBankIndex(lineId: LineId, banks: Bank[]): number {
  const known = [HOME_BANK[lineId], FALLBACK_BANK[lineId]].map((bankId) => banks.findIndex(({ id }) => id === bankId));
  return known.find((index) => index >= 0) ?? 0;
}

export const isHomeBank = (bankId: string, lineIds: LineId[]) => lineIds.some((lineId) => HOME_BANK[lineId] === bankId);

const LINE_ACCOUNTS: Record<LineId, { onTheWay: string; revenue: string; cost?: string }> = {
  cards: { onTheWay: "Card clearing", revenue: "Sales, online", cost: "Card fees" },
  shop: { onTheWay: "Card clearing", revenue: "Sales, shop", cost: "Card fees" },
  app: { onTheWay: "Wallet clearing", revenue: "Sales, app", cost: "Wallet fees" },
  invoices: { onTheWay: "Unpaid invoices", revenue: "Sales, wholesale" },
};

/** The accounts that the agent proposes for these sources and banks. */
export function planAccounts(lineIds: LineId[], banks: Bank[]): { group: string; names: string[] }[] {
  const planned = lineIds.map((id) => LINE_ACCOUNTS[id]);
  const toNames = (names: (string | undefined)[]) => [...new Set(names.filter((name) => name !== undefined))];
  return [
    { group: "Bank accounts", names: banks.map(({ name }) => name) },
    { group: "Money on the way", names: toNames(planned.map(({ onTheWay }) => onTheWay)) },
    { group: "Revenue", names: toNames(planned.map(({ revenue }) => revenue)) },
    { group: "Costs", names: toNames(planned.map(({ cost }) => cost)) },
    { group: "Liabilities", names: ["Refunds owed", "Sales tax"] },
  ].filter(({ names }) => names.length > 0);
}

const LINE_SOURCE: Record<LineId, string> = { cards: "cards", shop: "cards", app: "wallet", invoices: "invoices" };

/** Online and shop cards share one provider, so they also share one reconciliation. */
export function planFirstRuns(lineIds: LineId[], banks: Bank[]): FirstRun[] {
  const runs = lineIds.map((lineId) => {
    const sourceId = LINE_SOURCE[lineId];
    const bank = banks[getBankIndex(lineId, banks)];
    const reconciliation = findPair(sourceId, bank?.id) ?? findPair(sourceId, HOME_BANK[lineId]) ?? getReconciliation(MAIN_RECONCILIATION_ID);
    return {
      id: sourceId,
      name: `${getSource(sourceId).name} : ${bank?.name}`,
      matched: getMatchedCount(reconciliation),
      total: reconciliation.total,
      open: getOpenCount(reconciliation),
    };
  });
  return runs.filter(({ id }, index) => runs.findIndex((run) => run.id === id) === index);
}
