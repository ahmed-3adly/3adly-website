"use client";

import { useRef, useState } from "react";
import { Search } from "lucide-react";

import { TRANSACTIONS, type Transaction } from "../data";
import { DataTable, type Column } from "../DataTable";
import { LineName } from "../LineName";
import { formatMoney } from "../money";
import { getStatusLabel, StatusMark, type Status } from "../StatusMark";
import { TransactionPanel } from "./TransactionPanel";

type Density = "key" | "all";

const FILTERS: ("all" | Status)[] = ["all", "review", "partial", "exception", "matched"];
const COLUMNS: (Column<Transaction> & { isKey?: boolean })[] = [
  { label: "Date", isKey: true, render: ({ date }) => date },
  { label: "Transaction ID", render: ({ id }) => <code>{id}</code> },
  { label: "Account", isKey: true, render: ({ account }) => account },
  { label: "Other account", render: ({ counterAccount }) => counterAccount },
  { label: "Type", render: ({ type }) => type },
  { label: "Currency", render: ({ currency }) => currency },
  { label: "Gross", isNumber: true, render: ({ netCents, feeCents }) => formatMoney(netCents + feeCents) },
  { label: "Fee", isNumber: true, render: ({ feeCents }) => formatMoney(feeCents) },
  { label: "Amount", isKey: true, isNumber: true, render: ({ netCents }) => formatMoney(netCents) },
  { label: "Source", isKey: true, render: ({ source, line }) => <LineName line={line}>{source}</LineName> },
  { label: "Reference", render: ({ reference }) => <code>{reference}</code> },
  { label: "Batch", render: ({ batch }) => <code>{batch}</code> },
  { label: "Confidence", isNumber: true, render: ({ confidence }) => confidence ? `${confidence}%` : "None" },
  { label: "Status", isKey: true, render: ({ status }) => <StatusMark status={status} /> },
];
const KEY_COUNT = COLUMNS.filter(({ isKey }) => isKey).length + 1;
const ALL_COUNT = COLUMNS.length + 1;

export function TransactionsView() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [density, setDensity] = useState<Density>("key");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string>();

  const text = query.trim().toLowerCase();
  const rows = TRANSACTIONS.filter(({ status, description, id, reference }) =>
    (filter === "all" || status === filter) && [description, id, reference].some((value) => value.toLowerCase().includes(text)));
  const opened = TRANSACTIONS.find(({ id }) => id === openId);
  const nameColumn: Column<Transaction> = {
    label: "Description",
    render: ({ id, description }) => <button type="button" className="tl-rowlink" data-row={id} onClick={() => setOpenId(id)}>{description}</button>,
  };

  const handleClose = () => {
    rootRef.current?.querySelector<HTMLButtonElement>(`[data-row="${openId}"]`)?.focus();
    setOpenId(undefined);
  };

  return (
    <div className="tl-transactions" ref={rootRef}>
      <div className="tl-toolbar">
        <label className="tl-search"><Search size={16} aria-hidden="true" /><input type="search" placeholder="Search transactions" aria-label="Search transactions" value={query} onChange={({ target }) => setQuery(target.value)} /></label>
        <div className="tl-chips" role="group" aria-label="Status">
          {FILTERS.map((option) => <button key={option} type="button" aria-pressed={option === filter} onClick={() => setFilter(option)}>{option === "all" ? "All" : getStatusLabel(option)}</button>)}
        </div>
        <div className="tl-switch" role="group" aria-label="Columns">
          <button type="button" aria-pressed={density === "key"} onClick={() => setDensity("key")}>Key data<span>{KEY_COUNT}</span></button>
          <button type="button" aria-pressed={density === "all"} onClick={() => setDensity("all")}>All data<span>{ALL_COUNT}</span></button>
        </div>
      </div>
      <div className="tl-sheet" data-density={density}>
        <DataTable caption="Transactions" columns={[nameColumn, ...COLUMNS.filter(({ isKey }) => isKey || density === "all")]} rows={rows} getKey={({ id }) => id} selectedKey={openId} />
        {rows.length === 0 && <p className="tl-empty">No transaction fits this search. Try another status or word.</p>}
      </div>
      {opened && <TransactionPanel key={opened.id} transaction={opened} onClose={handleClose} />}
    </div>
  );
}
