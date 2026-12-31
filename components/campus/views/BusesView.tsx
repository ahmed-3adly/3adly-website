import { useState } from "react";
import { ArrowDownUp, Star } from "lucide-react";

import { type Bus, CANCEL_LIMIT, DAYS_OF_WEEK, getBuses, getStop, SEAT_PRICE, STOPS, TODAY_NAME, type WeekDay } from "../buses";
import { Chips } from "../Chips";
import { PLACE_IN_LINE } from "../events";
import { toClock, toCount, toWait } from "../format";
import { PayBar } from "../PayBar";
import type { Campus } from "../useCampus";

const FEW_SEATS = 5;

export function BusesView({ campus }: { campus: Campus }) {
  const home = getStop(campus.homeStopId).id;
  const [stopId, setStopId] = useState(home);
  const [isHome, setIsHome] = useState(campus.moment !== "bus");
  const [day, setDay] = useState<WeekDay>(TODAY_NAME);
  const [picked, setPicked] = useState<Bus | null>(null);
  const [isChoosing, setIsChoosing] = useState(false);
  const [stars, setStars] = useState([home, "nasr"]);
  const stop = getStop(stopId);
  const isToday = day === TODAY_NAME;
  const buses = getBuses(stopId, isHome, day).filter(({ time }) => !isToday || time > campus.now);
  const isMoving = campus.seat !== null && !campus.hasBusLeft;
  const stopButton = <button type="button" aria-expanded={isChoosing} onClick={() => setIsChoosing(!isChoosing)}><strong>{stop.name}</strong><small>{stop.area}</small></button>;
  const gate = <p><strong>Main gate</strong><small>Campus</small></p>;

  if (isChoosing) {
    return (
      <>
        <h4 className="cp-title">Choose your stop</h4>
        <ul className="cp-list">
          {STOPS.toSorted((a, b) => Number(stars.includes(b.id)) - Number(stars.includes(a.id))).map(({ id, name, area, ride }) => (
            <li key={id} className="cp-stop">
              <button type="button" className="cp-row" onClick={() => { setStopId(id); setPicked(null); setIsChoosing(false); }}><span className="cp-row-text"><strong>{name}</strong><small>{area}, {ride} min</small></span></button>
              <button type="button" className="cp-round" aria-pressed={stars.includes(id)} aria-label={`Keep ${name} on top`} onClick={() => setStars(stars.includes(id) ? stars.filter((star) => star !== id) : [...stars, id])}><Star size={19} aria-hidden="true" /></button>
            </li>
          ))}
        </ul>
      </>
    );
  }

  return (
    <>
      <div className="cp-route">
        <div><small>From</small>{isHome ? gate : stopButton}</div>
        <div><small>To</small>{isHome ? stopButton : gate}</div>
        <button type="button" className="cp-round" aria-label="Change direction" onClick={() => { setIsHome(!isHome); setPicked(null); }}><ArrowDownUp size={18} aria-hidden="true" /></button>
      </div>
      {isMoving && campus.seat && <p className="cp-hint">You have a seat on {campus.seat.day} at {toClock(campus.seat.bus.time)}. {campus.canChangeSeat ? "Pick another bus to move it. It costs nothing." : "It is too late to move it."}</p>}
      <Chips columns={5} label="Day" options={DAYS_OF_WEEK} value={day} onPick={(next) => { setDay(next); setPicked(null); }} />
      <h4 className="cp-title">{isToday ? "Next buses" : `Buses on ${day}`}</h4>
      {buses.length === 0 && <p className="cp-empty">No more buses today. Pick another day.</p>}
      <ul className="cp-list cp-times">
        {buses.map((bus) => (
          <li key={bus.id}>
            <button type="button" className="cp-row" aria-pressed={bus.id === picked?.id} onClick={() => setPicked(bus)}>
              <span className="cp-row-text"><strong>{toClock(bus.time)}</strong><small>Arrives {toClock(bus.time + stop.ride)}</small></span>
              <span className="cp-row-end">{isToday && bus.seats > 0 && <small>in {toWait(bus.time - campus.now)}</small>}<b data-few={bus.seats <= FEW_SEATS || undefined}>{bus.seats === 0 ? (campus.waits.includes(bus.id) ? "In line" : "Full") : toCount(bus.seats, "seat")}</b></span>
            </button>
          </li>
        ))}
      </ul>
      {picked && picked.seats === 0 && <div className="cp-next"><p className="cp-hint">The {toClock(picked.time)} bus is full. {campus.waits.includes(picked.id) ? `You are number ${PLACE_IN_LINE} in line.` : `Two people are waiting. Seats come back until ${CANCEL_LIMIT} minutes before it leaves.`}</p><button type="button" className="cp-button" data-quiet onClick={() => campus.toggleWait(picked.id)}>{campus.waits.includes(picked.id) ? "Leave the line" : "Wait for a seat"}</button></div>}
      {picked && picked.seats > 0 && <PayBar campus={campus} price={isMoving ? 0 : SEAT_PRICE} label={isMoving ? `Move to ${toClock(picked.time)}` : `Book ${toClock(picked.time)}`} isOff={isMoving && !campus.canChangeSeat} onPay={() => campus.bookSeat(picked, day)} />}
    </>
  );
}
