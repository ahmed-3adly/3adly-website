"use client";

import { useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";

import type { Transaction } from "../data";
import { getLineColor } from "../lines";
import { formatMoney } from "../money";
import { getStatusLabel, StatusMark } from "../StatusMark";

const TABS = ["Journey", "Entries", "Details", "Log", "Raw data"] as const;
type Tab = (typeof TABS)[number];

interface TransactionPanelProps {
  transaction: Transaction;
  onClose: () => void;
}

export function TransactionPanel({ transaction, onClose }: TransactionPanelProps) {
  const [tab, setTab] = useState<Tab>("Journey");
  const handleKeyDown = ({ key }: KeyboardEvent) => { if (key === "Escape") onClose(); };

  return (
    <aside className="tl-panel" aria-label={`Transaction ${transaction.id}`} onKeyDown={handleKeyDown}>
      <header>
        <div><p>{transaction.description}</p><b>{formatMoney(transaction.netCents)}</b></div>
        <button type="button" autoFocus className="tl-icon-button" aria-label="Close transaction" onClick={onClose}><X size={18} aria-hidden="true" /></button>
      </header>
      <StatusMark status={transaction.status} />
      <div className="tl-tabs" role="group" aria-label="Transaction parts">
        {TABS.map((option) => <button key={option} type="button" aria-pressed={option === tab} onClick={() => setTab(option)}>{option}</button>)}
      </div>
      <PanelBody tab={tab} transaction={transaction} />
    </aside>
  );
}

function PanelBody({ tab, transaction }: { tab: Tab; transaction: Transaction }) {
  if (tab === "Journey") return <Journey transaction={transaction} />;
  if (tab === "Entries") return <Entries transaction={transaction} />;
  if (tab === "Log") return <Log transaction={transaction} />;
  if (tab === "Raw data") return <pre className="tl-raw" tabIndex={0}>{toRawData(transaction)}</pre>;
  return (
    <dl className="tl-details">
      {Object.entries({ "Transaction ID": transaction.id, Date: transaction.date, Source: transaction.source, Reference: transaction.reference, Batch: transaction.batch, Type: transaction.type, Currency: transaction.currency, Fee: formatMoney(transaction.feeCents) })
        .map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
    </dl>
  );
}

function Journey({ transaction }: { transaction: Transaction }) {
  return (
    <ol className="tl-journey" style={{ color: getLineColor(transaction.line) }}>
      {toJourney(transaction).map(({ place, detail, isReached }) => <li key={place} data-reached={isReached}><strong>{place}</strong><span>{detail}</span></li>)}
    </ol>
  );
}

function toJourney({ line, type, source, account, counterAccount, netCents, feeCents, feeAccount, batch, date, status }: Transaction) {
  const books = { place: "General ledger", detail: status === "matched" ? counterAccount : getStatusLabel(status), isReached: status === "matched" };
  if (type === "Credit") return [{ place: "Requested", detail: source, isReached: true }, { place: account, detail: `${date}, ${formatMoney(-netCents)}`, isReached: true }, books];
  const isKnown = line !== "unknown";
  return [
    { place: isKnown ? source : "Source not found", detail: isKnown ? formatMoney(netCents + feeCents) : "Nothing explains this yet", isReached: isKnown },
    ...(feeAccount ? [{ place: feeAccount, detail: formatMoney(-feeCents), isReached: true }] : []),
    ...(batch !== "None" ? [{ place: "Paid out", detail: `Batch ${batch}`, isReached: true }] : []),
    { place: account, detail: `${date}, ${formatMoney(netCents)}`, isReached: true },
    books,
  ];
}

function Entries({ transaction: { type, account, counterAccount, netCents, feeCents, feeAccount } }: { transaction: Transaction }) {
  const grossCents = netCents + feeCents;
  const isDebit = type === "Debit";
  const entries = [
    { account, cents: netCents, isDebit },
    ...(feeAccount ? [{ account: feeAccount, cents: feeCents, isDebit: true }] : []),
    { account: counterAccount, cents: grossCents, isDebit: !isDebit },
  ];
  return (
    <table className="tl-entries">
      <thead><tr><th scope="col">Account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead>
      <tbody>{entries.map((entry) => <tr key={entry.account}><th scope="row">{entry.account}</th><td>{entry.isDebit && formatMoney(entry.cents)}</td><td>{!entry.isDebit && formatMoney(entry.cents)}</td></tr>)}</tbody>
      <tfoot><tr><th scope="row">Total</th><td>{formatMoney(grossCents)}</td><td>{formatMoney(grossCents)}</td></tr></tfoot>
    </table>
  );
}

function Log({ transaction: { date, source, confidence } }: { transaction: Transaction }) {
  return (
    <ol className="tl-log">
      <li><strong>Imported from {source}</strong>{date}, 05:58</li>
      <li><strong>Posted to the ledger</strong>{date}, 05:59</li>
      <li><strong>{confidence ? `Match suggested, ${confidence}% sure` : "No partner found"}</strong>{date}, 06:00</li>
    </ol>
  );
}

function toRawData({ id, reference, batch, currency, netCents, feeCents }: Transaction): string {
  return JSON.stringify({ id, settlement_id: reference, batch_id: batch, amount_minor: netCents, fee_minor: feeCents, currency, stat: "S" }, null, 2);
}
