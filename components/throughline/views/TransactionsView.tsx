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
/** Every field of a transaction, two to a cell, so that all of them fit without scrolling sideways. */
const COLUMNS: (Column<Transaction> & { renderMore: (row: Transaction) => string })[] = [
  { label: "Date", render: ({ date }) => date, renderMore: ({ type, currency }) => `${type}, ${currency}` },
  { label: "Account", render: ({ account }) => account, renderMore: ({ counterAccount }) => `Other: ${counterAccount}` },
  { label: "Amount", isNumber: true, stacked: "lead", render: ({ netCents }) => formatMoney(netCents), renderMore: ({ netCents, feeCents }) => feeCents > 0 ? `${formatMoney(netCents + feeCents)} less ${formatMoney(feeCents)} fee` : "No fee" },
  { label: "Source", render: ({ source, line }) => <LineName line={line}>{source}</LineName>, renderMore: ({ reference, batch }) => [reference, batch].filter((value) => value !== "None").join(", ") || "No reference" },
  { label: "Status", render: ({ status }) => <StatusMark status={status} />, renderMore: ({ confidence }) => confidence ? `${confidence}% sure` : "No confidence yet" },
];
const KEY_COUNT = 6;
const ALL_COUNT = 15;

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
  const nameColumn: (typeof COLUMNS)[number] = {
    label: "Description",
    render: ({ id, description }) => <button type="button" className="tl-rowlink" data-row={id} onClick={() => setOpenId(id)}>{description}</button>,
    renderMore: ({ id }) => id,
  };

  const columns = [nameColumn, ...COLUMNS].map(({ render, renderMore, ...column }) => ({
    ...column,
    render: (row: Transaction) => density === "key" ? render(row) : <>{render(row)}<small className="tl-more">{renderMore(row)}</small></>,
  }));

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
        <div className="tl-switch" role="group" aria-label="Fields">
          <button type="button" aria-pressed={density === "key"} onClick={() => setDensity("key")}>Key data<span>{KEY_COUNT}</span></button>
          <button type="button" aria-pressed={density === "all"} onClick={() => setDensity("all")}>All data<span>{ALL_COUNT}</span></button>
        </div>
      </div>
      <div className="tl-sheet" data-density={density}>
        <DataTable caption="Transactions" columns={columns} rows={rows} getKey={({ id }) => id} selectedKey={openId} />
        {rows.length === 0 && <p className="tl-empty">No transaction fits this search. Try another status or word.</p>}
      </div>
      {opened && <TransactionPanel key={opened.id} transaction={opened} onClose={handleClose} />}
    </div>
  );
}
