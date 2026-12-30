"use client";

import { useState } from "react";

import { Frame } from "../Frame";

const STOPS = [
  { name: "Customers pay", amount: "$13,000.00", happens: "Many small card sales, over two days.", risk: "Each source sends its own file, with its own words and dates.", answer: "Data sources and file mapping" },
  { name: "A fee is taken", amount: "-$390.00", happens: "The card provider keeps 3% before it pays out.", risk: "The bank never shows the fee, so the amounts stop agreeing.", answer: "Known fee rule, posted to Card fees" },
  { name: "Sales are grouped", amount: "Batch SB-1215", happens: "Many sales leave the provider as one payout.", risk: "One bank line can stand for dozens of sales.", answer: "Review, one to many" },
  { name: "A bank receives", amount: "$12,610.00", happens: "One deposit lands in the operating account, a day or two later.", risk: "Its date and reference can differ from the sale.", answer: "Card provider : Operating account" },
  { name: "The books agree", amount: "3 entries", happens: "Bank $12,610 and fee $390 on one side, card clearing $13,000 on the other.", risk: "One wrong match makes the whole month wrong.", answer: "Entries and audit log" },
];
const FEE_STOP = 1;

export function MoneySteps() {
  const [selected, setSelected] = useState(STOPS[FEE_STOP]);
  return (
    <Frame label="One card payout, step by step">
      <div className="tl-stops">
        <ol>{STOPS.map((stop) => <li key={stop.name}><button type="button" aria-pressed={stop === selected} onClick={() => setSelected(stop)}><strong>{stop.name}</strong>{stop.amount}</button></li>)}</ol>
        <dl className="tl-stops-detail" aria-live="polite">
          <div><dt>What happens</dt><dd>{selected.happens}</dd></div>
          <div><dt>What can go wrong</dt><dd>{selected.risk}</dd></div>
          <div><dt>What solves it</dt><dd>{selected.answer}</dd></div>
        </dl>
      </div>
    </Frame>
  );
}
