"use client";

import { useState } from "react";

import { ConfidenceLimits } from "../ConfidenceLimits";
import { LIMITS } from "../runs";

const RULES = [
  { name: "Same reference", isAi: false, detail: "The ID is equal in both sources" },
  { name: "Grouped payments", isAi: true, detail: "Payouts in one batch add up to the deposit" },
  { name: "Known fee", isAi: true, detail: "The gap equals a fee that you confirmed before" },
  { name: "Exchange rate", isAi: true, detail: "Amounts agree after conversion at the day’s rate" },
];
const POLICY = { "Settlement window": "Up to 2 business days", "Allowed difference": "$0.00", "Used by": "10 reconciliations" };

export function RulesView() {
  const [limits, setLimits] = useState(LIMITS);
  return (
    <div className="tl-rules">
      <section>
        <h4>How it matches, in order</h4>
        <ol className="tl-rule-list">{RULES.map(({ name, isAi, detail }, index) => <li key={name}><b>{index + 1}</b><span><strong>{name}{isAi && <em className="tl-ai">AI</em>}</strong>{detail}</span></li>)}</ol>
      </section>
      <section>
        <h4>How sure must the AI be?</h4>
        <ConfidenceLimits limits={limits} onChange={setLimits} />
        <dl className="tl-details">{Object.entries(POLICY).map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
      </section>
    </div>
  );
}
