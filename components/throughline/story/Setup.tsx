"use client";

import { useState } from "react";

import { LINES, type LineId } from "../lines";
import { StatusMark } from "../StatusMark";
import { ThroughlineLogo } from "../ThroughlineLogo";
import { THEMES } from "../tokens";
import { GrowingMap, type Bank } from "./GrowingMap";

const LINE_DETAILS: Record<LineId, string> = {
  cards: "Orders and your card provider",
  app: "Orders and a mobile wallet",
  invoices: "Your accounting system",
  shop: "A file from the till",
};
const BANKS: Bank[] = [
  { id: "operating", name: "Operating account", detail: "Card payouts arrive here" },
  { id: "collections", name: "Collections account", detail: "Wallet payouts and bank transfers" },
  { id: "euro", name: "Euro account", detail: "Customers who pay in euros" },
];
const ACCOUNT_SETS = [
  { name: "Online retail", detail: "Sales, refunds, card fees, delivery" },
  { name: "Services", detail: "Unpaid invoices, project income, contractors" },
  { name: "Import my own", detail: "A list from your accounting system" },
];
const STEPS = [
  { title: "Where does your money come from?", help: "Pick what you want to follow first. You can add more sources later.", action: "Continue" },
  { title: "Which accounts does it land in?", help: "Pick as many as you use. Each account becomes its own stop.", action: "Continue" },
  { title: "Where do you keep the books?", help: "Pick a set of ledger accounts. You can rename them later.", action: "Use this set" },
  { title: "Your first payment made it through", help: "This is example data. Connect a bank to see your own.", action: "Open my map" },
];
const LATER = ["Sign in to each bank", "Confirm your company details", "Invite your accountant"];
const toggle = <Id,>(ids: Id[], id: Id) => ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];

export function Setup() {
  const [step, setStep] = useState(0);
  const [lineIds, setLineIds] = useState<LineId[]>(["cards", "app"]);
  const [bankIds, setBankIds] = useState(["operating", "collections"]);
  const [accountSet, setAccountSet] = useState(ACCOUNT_SETS[0].name);
  const current = STEPS[step];
  const banks = BANKS.filter(({ id }) => bankIds.includes(id));
  const pairCount = lineIds.length + (step >= 2 ? banks.length : 0);
  const missing = (step === 0 && lineIds.length === 0 && "Pick one source") || (step === 1 && banks.length === 0 && "Pick one account");

  return (
    <div className="tl tl-frame tl-setup" style={THEMES.light} role="group" aria-label="Setup, working">
      <div className="tl-ask">
        <ThroughlineLogo />
        <div key={step} className="tl-step">
          <p>{current ? `Step ${step + 1} of ${STEPS.length}` : "Setup finished"}</p>
          <h3>{current?.title ?? "Three things can wait"}</h3>
          <p>{current?.help ?? "They stay on your dashboard until you are ready."}</p>
          {step === 0 && (
            <div className="tl-answers" role="group" aria-label="Sources">
              {LINES.map(({ id, name }) => <label key={id}><input type="checkbox" checked={lineIds.includes(id)} onChange={() => setLineIds(toggle(lineIds, id))} /><span><strong>{name}</strong>{LINE_DETAILS[id]}</span></label>)}
            </div>
          )}
          {step === 1 && (
            <div className="tl-answers" role="group" aria-label="Bank accounts">
              {BANKS.map(({ id, name, detail }) => <label key={id}><input type="checkbox" checked={bankIds.includes(id)} onChange={() => setBankIds(toggle(bankIds, id))} /><span><strong>{name}</strong>{detail}</span></label>)}
            </div>
          )}
          {step === 2 && (
            <div className="tl-answers" role="radiogroup" aria-label="Accounts">
              {ACCOUNT_SETS.map(({ name, detail }) => <label key={name}><input type="radio" name="accounts" checked={name === accountSet} onChange={() => setAccountSet(name)} /><span><strong>{name}</strong>{detail}</span></label>)}
            </div>
          )}
          {step === 3 && <p className="tl-lead"><strong>$12,610.00</strong><StatusMark status="matched" /></p>}
          {!current && <ul className="tl-todo">{LATER.map((task) => <li key={task}>{task}</li>)}</ul>}
        </div>
        <div className="tl-decide">
          {current && step > 0 && <button type="button" className="tl-button" onClick={() => setStep(step - 1)}>Back</button>}
          {current
            ? <button type="button" className="tl-button" data-main disabled={Boolean(missing)} onClick={() => setStep(step + 1)}>{missing || current.action}</button>
            : <button type="button" autoFocus className="tl-button" onClick={() => setStep(0)}>Start again</button>}
        </div>
      </div>
      <div className="tl-grow">
        <GrowingMap lines={LINES.filter(({ id }) => lineIds.includes(id))} banks={step >= 1 ? banks : []} hasBooks={step >= 2} />
        <p>{step === 0 ? "Your map starts with the sources you pick." : `${pairCount} ${pairCount === 1 ? "reconciliation" : "reconciliations"} will be ready to run.`}</p>
      </div>
    </div>
  );
}
