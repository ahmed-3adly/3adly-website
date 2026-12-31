"use client";

import { ArrowDown, type LucideIcon, QrCode, Sun } from "lucide-react";

import { CampusPlan } from "../CampusPlan";
import { getBuilding } from "../campus";
import { getEvent } from "../events";
import { toClock, toMoney } from "../format";
import { getStepsAfterEvent } from "../handOffs";
import { getService, type ServiceId } from "../services";
import { useCampus } from "../useCampus";

const EVENT = getEvent("othello");

/** Runs on the same state as the phone, so this is the integration itself and not a drawing of it. */
export function OneSeat() {
  const campus = useCampus({ moment: "event", place: { view: "event", id: EVENT.id } });
  const isSaved = campus.savedEvents.includes(EVENT.id);
  const inDay = campus.plan.filter(({ end }) => end > campus.now);
  const bus = getStepsAfterEvent(campus, EVENT).find(({ service }) => service === "buses");
  const changes: { service: ServiceId; name?: string; icon?: LucideIcon; before: string; after: string }[] = [
    { service: "wallet", before: `${toMoney(campus.balance)} EGP`, after: `${toMoney(campus.balance)} EGP, ${EVENT.price} less` },
    { service: "courses", name: "Your day", icon: Sun, before: "Nothing after 16:15", after: `${toClock(EVENT.start)} ${EVENT.name}` },
    { service: "pins", name: "Pass", icon: QrCode, before: "Gate and library", after: "Opens the theatre door too" },
    { service: "buses", before: "Next bus 17:30", after: campus.seat ? `Seat ${campus.seat.number}, ${toClock(campus.seat.bus.time)}` : "Offers the 18:30, after the play" },
  ];
  return (
    <div className="cp-one">
      <div className="cp-one-start">
        <p>Tonight, {toClock(EVENT.start)}</p>
        <h3>{EVENT.name}</h3>
        <p>{EVENT.about}</p>
        <button type="button" className="cp-button" data-quiet={isSaved || undefined} onClick={() => (isSaved ? campus.leaveEvent(EVENT) : campus.saveEvent(EVENT))}>{isSaved ? "Give my seat back" : `Save a seat, ${EVENT.price} EGP`}</button>
      </div>
      <ArrowDown size={26} aria-hidden="true" className="cp-one-arrow" />
      <ul aria-live="polite">
        {changes.map(({ service, name, icon, before, after }) => {
          const { icon: serviceIcon, name: serviceName } = getService(service);
          const Icon = icon ?? serviceIcon;
          return <li key={service} data-on={isSaved || undefined}><Icon size={20} aria-hidden="true" /><p><strong>{name ?? serviceName}</strong>{isSaved ? after : before}</p>{service === "buses" && isSaved && bus && <button type="button" className="cp-small" data-strong onClick={bus.onOpen}>Book it</button>}</li>;
        })}
        <li data-on={isSaved || undefined} className="cp-one-map"><p><strong>Map</strong>{isSaved ? "Shows the way from your last class" : "You are at the design studios"}</p><CampusPlan from={getBuilding(campus.positionId)} to={isSaved ? getBuilding(EVENT.buildingId) : undefined} busyIds={inDay.map(({ buildingId }) => buildingId)} /></li>
      </ul>
    </div>
  );
}
