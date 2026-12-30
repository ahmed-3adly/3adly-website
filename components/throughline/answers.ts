import { ACCOUNT_GROUPS } from "./data";
import { formatMoney } from "./money";
import { getName, getOpenCount, getReconciliation, getSource, getTotal, MAIN_RECONCILIATION_ID, RECONCILIATIONS, type Reconciliation } from "./network";
import { LIMITS } from "./runs";
import type { ViewId } from "./views/types";

export const ASSISTANT_NAME = "Conductor";

export interface Answer {
  id: string;
  question: string;
  text: string;
  parts?: { label: string; cents: number; isUnexplained?: boolean }[];
  /** Ids of the data sources behind the answer. */
  checkedIds: string[];
  action: { label: string; viewId: ViewId; reconciliationId?: string };
}

const EURO_ID = "euro";
const FILE_ID = "till";

const FIRST_TASK: Answer = {
  id: "first",
  question: "What should I do first today?",
  text: `Sign in to the euro account again. Its last sync was ${getSource(EURO_ID).sync}, so its new payments are missing. Then review the card payouts: ${getOpenCount(getReconciliation(MAIN_RECONCILIATION_ID))} of ${getTotal(getOpenCount)} open matches are there.`,
  checkedIds: [EURO_ID, "cards", "operating"],
  action: { label: "Open data sources", viewId: "sources" },
};
const UNKNOWN_DEPOSIT: Answer = {
  id: "unknown",
  question: "Who sent the $2,150.00 deposit?",
  text: "I don’t know. The deposit note is empty and the sender is new. No invoice, payout or order has this amount. Ask the bank for the sender’s name.",
  checkedIds: ["collections", "invoices", "wallet", "orders"],
  action: { label: "See the deposit", viewId: "review", reconciliationId: "collections-ledger" },
};
const ADD_BANK: Answer = {
  id: "bank",
  question: "How do I add another bank account?",
  text: "Open Data sources and press Add source. Pick Bank, then choose the ledger account it posts to. After that you can compare it with any other source.",
  checkedIds: ["operating", "collections", EURO_ID],
  action: { label: "Open data sources", viewId: "sources" },
};
const SIGN_IN: Answer = {
  id: "sign-in",
  question: "Why must I sign in to the euro account again?",
  text: "The bank ended the connection to keep the account safe. Nothing is lost. After you sign in, I fetch the days that are missing.",
  checkedIds: [EURO_ID],
  action: { label: "Open data sources", viewId: "sources" },
};
const DATE_FORMAT: Answer = {
  id: "date",
  question: "Why do you ask about the date in my file?",
  text: `03/12/2026 can mean 3 December or 12 March. A wrong guess would put ${getSource(FILE_ID).rows} rows on the wrong day, so I ask you once.`,
  checkedIds: [FILE_ID],
  action: { label: "Open file mapping", viewId: "mapping" },
};
const LIMIT: Answer = {
  id: "limit",
  question: `What happens when you are less than ${LIMITS.matched}% sure?`,
  text: `I don’t match it alone. You get my suggestion with the reasons, and you decide. Below ${LIMITS.exception}% it becomes an exception.`,
  checkedIds: ["cards", "operating"],
  action: { label: "Open review", viewId: "review" },
};

const PROVIDER_RECONCILIATIONS = ["cards-operating", "wallet-collections"].map(getReconciliation);
const sumCents = (parts: { cents: number }[]) => parts.reduce((sum, { cents }) => sum + cents, 0);
const toProviderParts = (pick: (reconciliation: Reconciliation) => number) => PROVIDER_RECONCILIATIONS.map((reconciliation) => ({ label: getSource(reconciliation.a).name, cents: pick(reconciliation) }));

const FEE_PARTS = toProviderParts(({ feeCents }) => feeCents);
const FEES: Answer = {
  id: "fees",
  question: "How much did we pay in fees this week?",
  text: `${formatMoney(sumCents(FEE_PARTS))}. Every fee has its own entry in the ledger.`,
  parts: FEE_PARTS,
  checkedIds: ["cards", "wallet", "ledger"],
  action: { label: "Open the ledger", viewId: "transactions" },
};
const WAY_PARTS = toProviderParts(({ onTheWayCents }) => onTheWayCents);
const ON_THE_WAY: Answer = {
  id: "way",
  question: "How much money is still on the way?",
  text: `${formatMoney(sumCents(WAY_PARTS))} left the providers and has not reached a bank account yet.`,
  parts: WAY_PARTS,
  checkedIds: ["cards", "wallet", "operating", "collections"],
  action: { label: "See the last run", viewId: "run", reconciliationId: MAIN_RECONCILIATION_ID },
};
const BANK_PARTS = ACCOUNT_GROUPS[0].accounts.filter(({ cents }) => cents > 0).map(({ name, cents }) => ({ label: name, cents }));
const CASH: Answer = {
  id: "cash",
  question: "How much is in our bank accounts?",
  text: `${formatMoney(sumCents(BANK_PARTS))} in ${BANK_PARTS.length} accounts. The euro account is shown in dollars.`,
  parts: BANK_PARTS,
  checkedIds: ["operating", "collections", EURO_ID],
  action: { label: "Open accounts", viewId: "accounts" },
};
const OWED: Answer = {
  id: "owed",
  question: "Which customer still owes us money?",
  text: "Oak Street paid $6,000.00 of invoice 84. The other $3,500.00 is still open.",
  checkedIds: ["invoices", "collections"],
  action: { label: "See the payment", viewId: "review", reconciliationId: "invoices-collections" },
};
const BUILT_BOOKS: Answer = {
  id: "books",
  question: "How did you build our accounts and ledger?",
  text: "From the sources and banks you picked at setup. Each kind of sale got a revenue account, and money on the way and fees got their own. You approved the list before I created it.",
  checkedIds: ["orders", "cards", "operating", "ledger"],
  action: { label: "Open accounts", viewId: "accounts" },
};

const SOURCE_VIEWS: ViewId[] = ["sources", "mapping", "keys"];
const LEDGER_VIEWS: ViewId[] = ["transactions", "entries"];
const MAX_RESULTS = 5;

/** Questions follow the screen and the reconciliation that the person is looking at. */
export function getAnswers(viewId: ViewId, reconciliationId = MAIN_RECONCILIATION_ID): Answer[] {
  if (SOURCE_VIEWS.includes(viewId)) return viewId === "mapping" ? [DATE_FORMAT, ADD_BANK, SIGN_IN] : [SIGN_IN, ADD_BANK, DATE_FORMAT];
  const difference = explainDifference(getReconciliation(reconciliationId));
  if (viewId === "accounts") return [BUILT_BOOKS, CASH, UNKNOWN_DEPOSIT, ADD_BANK];
  if (LEDGER_VIEWS.includes(viewId)) return [FEES, UNKNOWN_DEPOSIT, ON_THE_WAY, BUILT_BOOKS];
  return viewId === "rules" ? [LIMIT, difference, UNKNOWN_DEPOSIT] : [difference, FIRST_TASK, UNKNOWN_DEPOSIT, FEES];
}

/** Finds the sample questions that hold every typed word. */
export function findAnswers(query: string): Answer[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const all = [CASH, FEES, ON_THE_WAY, OWED, UNKNOWN_DEPOSIT, FIRST_TASK, BUILT_BOOKS, ADD_BANK, SIGN_IN, DATE_FORMAT, LIMIT, ...RECONCILIATIONS.map(explainDifference)];
  return all.filter(({ question, text }) => words.every((word) => `${question} ${text}`.toLowerCase().includes(word))).slice(0, MAX_RESULTS);
}

function explainDifference(reconciliation: Reconciliation): Answer {
  const { id, a, b, feeCents, onTheWayCents, currencyCents, unexplainedCents } = reconciliation;
  const parts = [
    { label: "Fees", cents: feeCents },
    { label: "On the way", cents: onTheWayCents },
    { label: "Exchange rate", cents: currencyCents },
    { label: "Not explained", cents: unexplainedCents, isUnexplained: true },
  ].filter(({ cents }) => cents > 0);
  const openCount = getOpenCount(reconciliation);
  return {
    id: `difference-${id}`,
    question: `Why do ${getName({ a, b }).replace(" : ", " and ")} differ?`,
    text: toDifferenceText(parts.length, unexplainedCents > 0),
    parts,
    checkedIds: [a, b],
    action: openCount > 0 ? { label: `Review ${openCount} open`, viewId: "review", reconciliationId: id } : { label: "See the last run", viewId: "run", reconciliationId: id },
  };
}

function toDifferenceText(partCount: number, hasGap: boolean): string {
  if (partCount === 0) return "They don’t. Both sides agree to the cent.";
  if (!hasGap) return "I can explain all of it.";
  return partCount === 1 ? "I could not explain this part. A person has to look." : "I can explain most of it. The last part needs a person.";
}
