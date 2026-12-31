import { useState } from "react";
import { Check, Clock } from "lucide-react";

import { Chips } from "../Chips";
import { toClock, toMoney } from "../format";
import { getStepsAfterRide } from "../handOffs";
import { NextSteps } from "../NextSteps";
import { getService } from "../services";
import type { Campus } from "../useCampus";

const RATINGS = ["Good", "Hard to ride", "Broken"] as const;
const STEPS = ["Sent", "A person is checking", "Answer in 2 days"];

export function ReceiptView({ campus }: { campus: Campus }) {
  const [rating, setRating] = useState<(typeof RATINGS)[number] | "">("");
  const payment = campus.payments.find(({ id }) => id === campus.here.id) ?? campus.payments[0];
  const { title, detail, amount, day, time, state, problem, service, code } = payment;
  const facts = [
    { name: "For", value: detail },
    { name: "When", value: `${day}, ${toClock(time)}` },
    { name: "Service", value: getService(service).name },
    { name: "Status", value: state },
    ...(problem ? [{ name: "Problem", value: problem }] : []),
  ];
  return (
    <>
      <section className="cp-receipt"><h4>{title}</h4><strong>{toMoney(Math.abs(amount))}<small>EGP</small></strong><p>{state === "Waiting" ? "Not in your wallet yet" : amount > 0 ? "Added to your wallet" : "Paid from your wallet"}</p></section>
      {state === "Waiting" && <>{code ? <section className="cp-cash"><p>Say this number at any payment shop</p><strong>{code}</strong><p>It works until tomorrow, {toClock(time)}</p></section> : <p className="cp-hint">The link shows your first name and the amount. Your payments stay private.</p>}<button type="button" className="cp-button" onClick={() => campus.receiveCash(payment.id)}>Show what happens after it is paid</button></>}
      <dl className="cp-facts">{facts.map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      {state === "Under review" && <ol className="cp-steps">{STEPS.map((step, index) => <li key={step} data-done={index === 0 || undefined}>{index === 0 ? <Check size={16} aria-hidden="true" /> : <Clock size={16} aria-hidden="true" />}{step}</li>)}</ol>}
      {service === "bikes" && state === "Paid" && <><h4 className="cp-title">How was the bike?</h4><Chips<string> label="How was the bike" options={RATINGS} value={rating} onPick={(next) => { setRating(next as typeof rating); campus.setNote(next === RATINGS[0] ? "Thank you" : "Thank you. The workshop will check it."); }} /></>}
      {service === "bikes" && day === "Today" && <NextSteps steps={getStepsAfterRide(campus)} />}
      {state === "Paid" && <button type="button" className="cp-button" data-quiet onClick={() => campus.setSheet({ kind: "problem", id: payment.id })}>Something is wrong</button>}
    </>
  );
}
