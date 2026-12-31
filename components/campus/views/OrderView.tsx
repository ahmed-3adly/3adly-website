import { Check } from "lucide-react";

import { getDish, getKitchen } from "../dining";
import { toClock, toMoney } from "../format";
import { getStepsAfterOrder } from "../handOffs";
import { NextSteps } from "../NextSteps";
import { ORDER_KEPT } from "../rules";
import type { Campus } from "../useCampus";

export function OrderView({ campus }: { campus: Campus }) {
  const { order, now, isCooking } = campus;
  if (!order) return <p className="cp-empty">No order right now. Past orders are in your wallet.</p>;
  const canCancel = now < order.cooksAt;
  const steps = [
    { name: "Order received", time: order.placedAt, isDone: true },
    { name: "Cooking", time: order.cooksAt, isDone: !canCancel },
    { name: "Ready at the counter", time: order.readyAt, isDone: !isCooking },
  ];
  return (
    <>
      <section className="cp-order"><p>{getKitchen(order.kitchenId).name}</p><strong>{order.number}</strong><p>{isCooking ? `Ready in ${order.readyAt - now} min` : "Say this number at the counter"}</p></section>
      <ol className="cp-steps">{steps.map(({ name, time, isDone }) => <li key={name} data-done={isDone || undefined}>{isDone ? <Check size={16} aria-hidden="true" /> : <i aria-hidden="true" />}{name}<time>{toClock(time)}</time></li>)}</ol>
      <ul className="cp-lines">{order.lines.map((line, index) => <li key={index}><div><strong>{line.count > 1 && `${line.count} × `}{getDish(line.dishId).name}</strong><small>{Object.values(line.picks).flat().join(", ")}</small>{line.note && <small>“{line.note}”</small>}</div></li>)}</ul>
      <NextSteps steps={getStepsAfterOrder(campus)} />
      <p className="cp-hint">{toMoney(order.total)} EGP, paid from your wallet</p>
      <p className="cp-hint">{canCancel ? `Free to cancel until ${toClock(order.cooksAt)}, when the cooking starts.` : `The counter keeps it until ${toClock(order.readyAt + ORDER_KEPT)}.`}</p>
      {canCancel && <button type="button" className="cp-button" data-quiet onClick={campus.cancelOrder}>Cancel the order</button>}
      {!isCooking && <button type="button" className="cp-button" onClick={campus.collectOrder}>I have my food</button>}
    </>
  );
}
