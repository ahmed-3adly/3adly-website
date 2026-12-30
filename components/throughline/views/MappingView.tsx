"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const ROW_COUNT = 188;
const QUESTIONS = [
  { column: "closed_at", sample: "03/12/2026", field: "Date", group: "Supporting fields", question: "Day first or month first?", options: ["3 December 2026", "12 March 2026"] },
  { column: "stat", sample: "S", field: "Status", group: "Status values", question: "What does S mean?", options: ["Posted", "Pending"] },
];
const KNOWN = [
  { group: "Core fields", column: "receipt_no", sample: "R-2041", field: "Unique reference" },
  { group: "Core fields", column: "amt_minor", sample: "128400", field: "Amount", result: "$1,284.00, posts to Sales, shop" },
  { group: "Core fields", column: "tax_minor", sample: "10700", field: "Tax", result: "$107.00, posts to Sales tax" },
  { group: "Supporting fields", column: "till_id", sample: "T-02", field: "Metadata" },
];

export function MappingView() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isImported, setIsImported] = useState(false);
  const left = QUESTIONS.filter(({ column }) => !answers[column]).length;

  const handleReset = () => { setAnswers({}); setIsImported(false); };

  return (
    <div className="tl-mapping">
      <p className="tl-lead"><strong>shop-till.csv</strong> 4 of 6 columns recognised. Two could mean more than one thing.</p>
      <ul className="tl-map-list">
        {QUESTIONS.map(({ column, sample, field, group, question, options }) => (
          <li key={column} data-open={!answers[column]}>
            <span className="tl-map-from"><code>{column}</code><small>{sample}</small></span>
            <ArrowRight size={16} aria-hidden="true" />
            <span className="tl-map-to">{field}<small>{group}</small></span>
            <fieldset disabled={isImported}>
              <legend>{question}</legend>
              {options.map((option) => <label key={option}><input type="radio" name={column} checked={answers[column] === option} onChange={() => setAnswers({ ...answers, [column]: option })} />{option}</label>)}
            </fieldset>
          </li>
        ))}
        {KNOWN.map(({ group, column, sample, field, result }) => (
          <li key={column}>
            <span className="tl-map-from"><code>{column}</code><small>{sample}</small></span>
            <ArrowRight size={16} aria-hidden="true" />
            <span className="tl-map-to">{field}<small>{group}</small></span>
            <span className="tl-map-result"><Check size={16} aria-hidden="true" />{result ?? sample}</span>
          </li>
        ))}
      </ul>
      <div className="tl-decide">
        <p role="status">{isImported ? `${ROW_COUNT} rows imported to Transactions.` : "Nothing is saved until you import."}</p>
        {isImported
          ? <button key="reset" type="button" autoFocus className="tl-button" onClick={handleReset}>Try again</button>
          : <button key="import" type="button" className="tl-button" data-main disabled={left > 0} onClick={() => setIsImported(true)}>{left > 0 ? `${left} ${left === 1 ? "answer" : "answers"} left` : `Import ${ROW_COUNT} rows`}</button>}
      </div>
    </div>
  );
}
