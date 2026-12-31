import { useState } from "react";
import { Trash2 } from "lucide-react";

import { Chips } from "../Chips";
import { getDish, getKitchen } from "../dining";
import { toMoney } from "../format";
import { getPickUpTimes } from "../handOffs";
import { PayBar } from "../PayBar";
import { type Campus, getCartTotal, getLineTotal } from "../useCampus";

export function CartView({ campus }: { campus: Campus }) {
  const { lines, order } = campus;
  const [pickUp, setPickUp] = useState("");
  if (lines.length === 0) return <p className="cp-empty">Your order is empty. Choose a kitchen in Dining.</p>;
  const kitchen = getKitchen(getDish(lines[0].dishId).kitchenId);
  const times = getPickUpTimes(campus, kitchen.wait);
  const isClosed = campus.now + kitchen.wait > kitchen.until;
  const chosen = times.find(({ name }) => name === pickUp) ?? times[0];
  return (
    <>
      <p className="cp-lede">{kitchen.name}</p>
      <ul className="cp-lines">
        {lines.map((line, index) => {
          const dish = getDish(line.dishId);
          return (
            <li key={`${dish.id}-${index}`}>
              <div><strong>{line.count > 1 && `${line.count} × `}{dish.name}</strong><small>{Object.values(line.picks).flat().join(", ") || dish.about}</small>{line.note && <small>“{line.note}”</small>}<button type="button" className="cp-link" onClick={() => campus.setSheet({ kind: "dish", id: dish.id, line: index })}>Change</button></div>
              <b>{toMoney(getLineTotal(line))}</b>
              <button type="button" className="cp-round" aria-label={`Remove ${dish.name}`} onClick={() => campus.setLines(lines.filter((_, position) => position !== index))}><Trash2 size={17} aria-hidden="true" /></button>
            </li>
          );
        })}
      </ul>
      {order && <><p className="cp-hint">Order {order.number} is still open. Pick it up, then pay for this one.</p><button type="button" className="cp-button" data-quiet onClick={() => campus.open("order")}>See order {order.number}</button></>}
      <h4 className="cp-title">Pick up</h4>
      <Chips columns={1} label="Pick up" options={times.map(({ name }) => name)} value={chosen.name} onPick={setPickUp} />
      <p className="cp-hint" data-wrong={isClosed || undefined}>{isClosed ? `${kitchen.name} is closed now. Your order stays here until tomorrow.` : "Service and tax are in the price. Cancel for free until the cooking starts."}</p>
      <PayBar campus={campus} price={getCartTotal(lines)} label="Pay" isOff={order !== null || isClosed} onPay={() => campus.placeOrder(lines, chosen.time)} />
    </>
  );
}
