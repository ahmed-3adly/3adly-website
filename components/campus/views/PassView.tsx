import { toClock, toMoney } from "../format";
import { getEvent } from "../events";
import { PassCode } from "../PassCode";
import { STUDENT } from "../services";
import type { Campus } from "../useCampus";

export function PassView({ campus }: { campus: Campus }) {
  const { seat, savedEvents, ride, order, visit } = campus;
  const uses = [
    { name: "Gate and library", value: "Always open" },
    { name: "Bus", value: seat ? `Seat ${seat.number}, ${seat.day} ${toClock(seat.bus.time)}` : "No seat booked" },
    { name: "Bike", value: ride ? "Riding now" : "Scan at any station" },
    { name: "Food", value: order ? `Order ${order.number}` : "Shows your order at the counter" },
    ...savedEvents.map((id) => ({ name: getEvent(id).name, value: `1 seat, ${toClock(getEvent(id).start)}` })),
    ...(visit ? [{ name: "Clinic", value: `Sunday, ${visit.time}` }] : []),
    { name: "Wallet", value: `${toMoney(campus.balance)} EGP` },
  ];
  return (
    <div className="cp-pass">
      <h3>Your pass</h3>
      <article><PassCode label="Sample pass code" /><div><strong>{STUDENT.name}</strong><p>{STUDENT.faculty}</p><p>{STUDENT.number}</p></div></article>
      <p>One code for every door, bus and counter.</p>
      <dl className="cp-facts">{uses.map(({ name, value }) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  );
}
