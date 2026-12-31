import { useId, useState } from "react";
import { Banknote, Check, CreditCard, type LucideIcon, Smartphone, UsersRound } from "lucide-react";

import { METHODS } from "../activity";
import { Chips } from "../Chips";
import { toMoney } from "../format";
import type { Campus } from "../useCampus";

const AMOUNTS = ["100", "200", "500", "1000"] as const;
const LEAST = 50;
const MOST = 5000;
const ICONS: Record<string, LucideIcon> = { phone: Smartphone, cash: Banknote, family: UsersRound };

type Step = "amount" | "method" | "done";

export function TopUpSheet({ campus, missing, isAtMethod }: { campus: Campus; missing?: number; isAtMethod?: boolean }) {
  // Radio buttons with one name share one choice on the whole page, and this page shows many phones.
  const group = useId();
  const [step, setStep] = useState<Step>(isAtMethod ? "method" : "amount");
  const [amount, setAmount] = useState<string>(AMOUNTS.find((item) => Number(item) >= (missing ?? 200)) ?? String(Math.ceil(missing ?? LEAST)));
  const [methodId, setMethodId] = useState(METHODS[0].id);
  const method = METHODS.find(({ id }) => id === methodId) ?? METHODS[0];
  const value = Number(amount);
  const isWrong = value < LEAST || value > MOST;

  function handlePay() {
    if (method.id === "cash") return campus.askForCashCode(value);
    if (method.id === "family") return campus.askFamily(value);
    campus.topUp(value, method.name);
    setStep("done");
  }

  if (step === "done") {
    return (
      <>
        <section className="cp-done"><span><Check size={34} aria-hidden="true" /></span><strong>{toMoney(value)} EGP added</strong><p>From {method.name.toLowerCase()}</p></section>
        <dl className="cp-facts"><div><dt>New balance</dt><dd>{toMoney(campus.balance)} EGP</dd></div><div><dt>Fee</dt><dd>None</dd></div></dl>
        <button type="button" className="cp-button" onClick={() => campus.setSheet(null)}>{missing === undefined ? "Done" : "Back to your payment"}</button>
      </>
    );
  }
  if (step === "method") {
    return (
      <>
        <button type="button" className="cp-amount" onClick={() => setStep("amount")}><strong>{toMoney(value)} EGP</strong><span>Change</span></button>
        <ul className="cp-methods">
          {METHODS.map(({ id, name, detail, isOff }) => { const Icon = ICONS[id] ?? CreditCard; return <li key={id}><label data-off={isOff || undefined}><Icon size={21} aria-hidden="true" /><span><strong>{name}</strong><small>{detail}</small></span><input type="radio" name={group} checked={id === methodId} disabled={isOff} onChange={() => setMethodId(id)} /></label></li>; })}
        </ul>
        <button type="button" className="cp-button" onClick={handlePay}>{method.id === "cash" ? "Get the code" : method.id === "family" ? "Send the link" : `Add ${toMoney(value)} EGP`}</button>
      </>
    );
  }
  return (
    <>
      {missing !== undefined && <p className="cp-warning">You need {toMoney(missing)} EGP more. Your payment waits for you.</p>}
      <label className="cp-big-field"><span>Amount in EGP</span><input inputMode="numeric" value={amount} aria-invalid={isWrong || undefined} onChange={(event) => setAmount(event.target.value.replace(/\D/g, "").slice(0, String(MOST).length))} /></label>
      <Chips<string> label="Quick amounts" options={AMOUNTS} value={amount} onPick={setAmount} />
      <p className="cp-hint" data-wrong={isWrong || undefined}>{isWrong ? `From ${LEAST} to ${MOST} EGP.` : `You will have ${toMoney(campus.balance + value)} EGP.`}</p>
      <button type="button" className="cp-button" disabled={isWrong} onClick={() => setStep("method")}>Choose how to pay</button>
    </>
  );
}
