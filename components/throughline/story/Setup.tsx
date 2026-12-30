"use client";

import { useState } from "react";

import { ASSISTANT_NAME } from "../answers";
import { LINES, type LineId } from "../lines";
import { formatCount } from "../money";
import { toPercent } from "../percent";
import { ThroughlineLogo } from "../ThroughlineLogo";
import { THEMES } from "../tokens";
import { isHomeBank, planAccounts, planFirstRuns, type Bank, type FirstRun } from "./books";
import { GrowingMap } from "./GrowingMap";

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
const STEPS = [
  { title: "Where does your money come from?", help: "Pick what you want to follow first. You can add more sources later.", action: "Continue" },
  { title: "Which accounts does it land in?", help: "Pick as many as you use. Each account becomes its own stop.", action: "Continue" },
  { title: "Conductor built your books", help: "Accounts and a ledger, made from your sources and banks. Untick what you don’t need.", action: "Create" },
  { title: "Your first reconciliation is done", help: "This is example data. Connect a bank to see your own.", action: "Open my map" },
];
const LATER = ["Sign in to each bank", "Confirm your company details", "Invite your accountant"];
const toggle = <Id,>(ids: Id[], id: Id) => ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];

export function Setup() {
  const [step, setStep] = useState(0);
  const [lineIds, setLineIds] = useState<LineId[]>(["cards", "app"]);
  const [bankIds, setBankIds] = useState(["operating", "collections"]);
  const [skippedNames, setSkippedNames] = useState<string[]>([]);
  const current = STEPS[step];
  const banks = BANKS.filter(({ id }) => bankIds.includes(id));
  const plan = planAccounts(lineIds, banks);
  const accountCount = plan.flatMap(({ names }) => names).filter((name) => !skippedNames.includes(name)).length;
  const runs = planFirstRuns(lineIds, banks);
  const missing = (step === 0 && lineIds.length === 0 && "Pick one source") || (step === 1 && banks.length === 0 && "Pick one account") || (step === 2 && accountCount === 0 && "Keep one account");
  const action = step === 2 ? `Create ${accountCount} accounts` : current?.action;

  return (
    <div className="tl tl-frame tl-setup" style={THEMES.light} role="group" aria-label="Setup, working">
      <div className="tl-ask">
        <ThroughlineLogo />
        <div key={step} className="tl-step">
          <p>{current ? `Step ${step + 1} of ${STEPS.length}` : "Setup finished"}</p>
          <h3>{current?.title ?? "Three things can wait"}</h3>
          <p>{current?.help ?? "They stay on your dashboard until you are ready."}</p>
          <p className="tl-tip"><b>{ASSISTANT_NAME}</b>{getTip(step, lineIds, runs)}</p>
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
            <div className="tl-plan">
              {plan.map(({ group, names }) => (
                <fieldset key={group}>
                  <legend>{group}</legend>
                  {names.map((name) => <label key={name}><input type="checkbox" checked={!skippedNames.includes(name)} onChange={() => setSkippedNames(toggle(skippedNames, name))} />{name}</label>)}
                </fieldset>
              ))}
            </div>
          )}
          {step === 3 && (
            <ul className="tl-first-runs">
              {runs.map(({ id, name, matched, total, open }) => <li key={id}><strong>{name}</strong><span className="tl-track" aria-hidden="true"><i style={{ width: toPercent(matched, total) }} /></span><span>{toPercent(matched, total)} matched by AI</span><span>{open} need you</span></li>)}
            </ul>
          )}
          {!current && <ul className="tl-todo">{LATER.map((task) => <li key={task}>{task}</li>)}</ul>}
        </div>
        <div className="tl-decide">
          {current && step > 0 && <button type="button" className="tl-button" onClick={() => setStep(step - 1)}>Back</button>}
          {current
            ? <button type="button" className="tl-button" data-main disabled={Boolean(missing)} onClick={() => setStep(step + 1)}>{missing || action}</button>
            : <button type="button" autoFocus className="tl-button" onClick={() => setStep(0)}>Start again</button>}
        </div>
      </div>
      <div className="tl-grow">
        <GrowingMap lines={LINES.filter(({ id }) => lineIds.includes(id))} banks={step >= 1 ? banks : []} hasBooks={step >= 2} />
        <p>{getMapNote(step, runs.length, accountCount)}</p>
      </div>
    </div>
  );
}

/** The agent answers the doubt that each step usually brings. */
function getTip(step: number, lineIds: LineId[], runs: FirstRun[]): string {
  const homes = BANKS.filter(({ id }) => isHomeBank(id, lineIds)).map(({ name }) => name.toLowerCase());
  const sum = (pick: (run: FirstRun) => number) => formatCount(runs.reduce((total, run) => total + pick(run), 0));
  const tips = [
    "Not sure? If customers pay by card on your site, start with Online cards.",
    `From the sources you picked, I expect money in the ${new Intl.ListFormat("en").format(homes)}.`,
    "Fees get their own account, so a short payout never looks like lost money.",
    `I matched ${sum(({ matched }) => matched)} of ${sum(({ total }) => total)} records. Each open one comes with a reason.`,
  ];
  return tips[step] ?? "You can ask me from any screen.";
}

function getMapNote(step: number, runCount: number, accountCount: number): string {
  if (step === 0) return "Your map starts with the sources you pick.";
  if (step === 2) return `${accountCount} accounts and one ledger, ready to create.`;
  const name = runCount === 1 ? "reconciliation" : "reconciliations";
  return step === 1 ? `${runCount} ${name} will be ready to run.` : `${runCount} ${name} finished.`;
}
