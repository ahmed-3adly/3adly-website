"use client";

import { useState } from "react";

import type { Category, Source } from "./network";
import { SourceIcon } from "./SourceIcon";

const CATEGORIES: { category: Category; detail: string; zone: Source["zone"]; name: string; account: string }[] = [
  { category: "Bank", detail: "Retail, digital, investment", zone: "banks", name: "Savings account", account: "New bank account" },
  { category: "Payment provider", detail: "Cards, wallets, gateways", zone: "providers", name: "Second card provider", account: "Card clearing" },
  { category: "ERP", detail: "Invoices, bills, customers", zone: "records", name: "Supplier bills", account: "Delivery" },
  { category: "Internal ledger", detail: "General ledger, accounts payable", zone: "books", name: "Accounts payable", account: "Unpaid bills" },
  { category: "Database", detail: "Orders from your own product", zone: "records", name: "Subscriptions", account: "Sales, online" },
  { category: "File", detail: "Anything you can export as CSV", zone: "records", name: "Market stall sales", account: "Sales, shop" },
];
const CONNECTIONS: { connection: Source["connection"]; detail: string }[] = [
  { connection: "Online", detail: "Sign in once. It syncs by itself." },
  { connection: "API", detail: "Your developers send the data with a key." },
  { connection: "File upload", detail: "Upload a CSV, then map its columns." },
];
const FREQUENCIES = ["Every hour", "Every 12 hours", "Every day"];

interface AddSourceProps {
  onAdd: (source: Source) => void;
  onCancel: () => void;
}

export function AddSource({ onAdd, onCancel }: AddSourceProps) {
  const [choice, setChoice] = useState(CATEGORIES[0]);
  const [connection, setConnection] = useState(CONNECTIONS[0].connection);
  const [name, setName] = useState(CATEGORIES[0].name);
  const [frequency, setFrequency] = useState(FREQUENCIES[1]);
  const isFile = choice.category === "File";
  const used = isFile ? "File upload" : connection;

  const handleCategory = (next: (typeof CATEGORIES)[number]) => { setChoice(next); setName(next.name); };
  const handleAdd = () => onAdd({
    id: `new-${Date.now()}`, name, zone: choice.zone, category: choice.category, connection: used,
    frequency: used === "File upload" ? "By hand" : frequency, sync: "Not yet", currency: "USD", rows: 0, reportedCents: 0, account: choice.account, status: "waiting",
  });

  return (
    <div className="tl-add">
      <fieldset className="tl-picker">
        <legend>What is it?</legend>
        <div>{CATEGORIES.map((option) => (
          <label key={option.category}><input type="radio" name="category" checked={option === choice} onChange={() => handleCategory(option)} /><SourceIcon category={option.category} /><span>{option.category}<small>{option.detail}</small></span></label>
        ))}</div>
      </fieldset>
      <fieldset className="tl-picker">
        <legend>How does it connect?</legend>
        <div>{CONNECTIONS.map((option) => (
          <label key={option.connection} data-taken={isFile && option.connection !== "File upload"}><input type="radio" name="connection" checked={option.connection === used} disabled={isFile && option.connection !== "File upload"} onChange={() => setConnection(option.connection)} /><span>{option.connection}<small>{option.detail}</small></span></label>
        ))}</div>
      </fieldset>
      <div className="tl-create-settings">
        <label className="tl-field">Name<input type="text" value={name} onChange={({ target }) => setName(target.value)} /></label>
        <label className="tl-field">Sync<select value={frequency} disabled={used === "File upload"} onChange={({ target }) => setFrequency(target.value)}>{FREQUENCIES.map((option) => <option key={option}>{option}</option>)}</select></label>
        <h5>Where it posts</h5>
        <dl className="tl-details">
          {choice.category === "Payment provider"
            ? <><div><dt>Net amount</dt><dd>{choice.account}</dd></div><div><dt>Fee</dt><dd>Card fees</dd></div><div><dt>Gross amount</dt><dd>Sales, by channel</dd></div></>
            : <div><dt>Amount</dt><dd>{choice.account}</dd></div>}
        </dl>
        <div className="tl-decide">
          <button type="button" className="tl-button" onClick={onCancel}>Cancel</button>
          <button type="button" className="tl-button" data-main disabled={!name.trim()} onClick={handleAdd}>{name.trim() ? "Add source" : "Give it a name"}</button>
        </div>
      </div>
    </div>
  );
}
