"use client";

import { useState } from "react";

import { ConfidenceLimits } from "../ConfidenceLimits";
import { LIMITS } from "../runs";

const RULES = [
  { name: "Same reference", detail: "The ID is equal in both sources" },
  { name: "Grouped payments", detail: "Payouts in one batch add up to the deposit" },
  { name: "Known fee", detail: "The gap equals a fee that you confirmed before" },
  { name: "Exchange rate", detail: "Amounts agree after conversion at the day’s rate" },
];
const POLICY = { "Settlement window": "Up to 2 business days", "Allowed difference": "$0.00", "Used by": "10 reconciliations" };

export function RulesView() {
  const [limits, setLimits] = useState(LIMITS);
  return (
    <div className="tl-rules">
      <section>
        <h4>Rules, in order</h4>
        <ol className="tl-rule-list">{RULES.map(({ name, detail }, index) => <li key={name}><b>{index + 1}</b><span><strong>{name}</strong>{detail}</span></li>)}</ol>
      </section>
      <section>
        <h4>How sure is sure enough?</h4>
        <ConfidenceLimits limits={limits} onChange={setLimits} />
        <dl className="tl-details">{Object.entries(POLICY).map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
      </section>
    </div>
  );
}
