import { Phone } from "lucide-react";

import { getLine, getStop, TODAY_NAME } from "../buses";
import { toClock } from "../format";
import { getStepsAfterSeat } from "../handOffs";
import { NextSteps } from "../NextSteps";
import { PassCode } from "../PassCode";
import { Row } from "../Row";
import type { Campus } from "../useCampus";

export function TicketView({ campus }: { campus: Campus }) {
  const { seat, canChangeSeat } = campus;
  if (!seat) return <ul className="cp-list"><Row title="No seat booked" detail="Choose a bus first" onOpen={() => campus.open("buses")} /></ul>;
  const { bus, day, number } = seat;
  const isToday = day === TODAY_NAME;
  const stop = getStop(bus.stopId);
  return (
    <>
      <article className="cp-ticket">
        <div className="cp-ticket-way"><p><strong>{toClock(bus.time)}</strong>{bus.isHome ? "Main gate" : stop.name}</p><i aria-hidden="true" /><p><strong>{toClock(bus.time + stop.ride)}</strong>{bus.isHome ? stop.name : "Main gate"}</p></div>
        <dl><div><dt>Seat</dt><dd>{number}</dd></div><div><dt>Day</dt><dd>{day}</dd></div><div><dt>Bus</dt><dd>C 12</dd></div></dl>
        <div className="cp-ticket-code"><PassCode label="Sample boarding code" /></div>
      </article>
      <h4 className="cp-title">On the way</h4>
      <ol className="cp-stops">{getLine(bus).map(({ name, time }) => <li key={name} data-past={isToday && time <= campus.now ? true : undefined}><time>{toClock(time)}</time>{name}</li>)}</ol>
      <ul className="cp-list"><Row lead={<Phone size={19} aria-hidden="true" />} title="Bus office" detail="Late, lost something or need help" onOpen={() => campus.open("person", "sherif")} /></ul>
      <NextSteps steps={getStepsAfterSeat(campus)} />
      <p className="cp-hint">{canChangeSeat ? "You can cancel or move your seat until 10 minutes before the bus leaves." : "It is too late to cancel this seat."}</p>
      {canChangeSeat && <button type="button" className="cp-button" data-quiet onClick={campus.cancelSeat}>Cancel and get the money back</button>}
    </>
  );
}
