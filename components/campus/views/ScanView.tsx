import { ScanLine } from "lucide-react";

import { BIKE_PRICE_PER_HOUR, getBuilding, getFare, getStation, getTrip } from "../campus";
import { toMoney } from "../format";
import { BIKE_MINIMUM } from "../rules";
import type { Campus } from "../useCampus";

const BIKE_NUMBER = 207;

export function ScanView({ campus }: { campus: Campus }) {
  const [stationId, buildingId] = (campus.here.id ?? "").split(">");
  const station = getStation(stationId);
  const to = getBuilding(buildingId);
  const minutes = getTrip(getBuilding(station.buildingId), to).bike;
  if (campus.ride) return <p className="cp-empty">You already have a bike. Open the ride in the bar below.</p>;
  return (
    <>
      <div className="cp-scan"><ScanLine size={84} strokeWidth={1} aria-hidden="true" /><p>Point at the code between the handles</p></div>
      <dl className="cp-facts">
        <div><dt>Bike</dt><dd>{BIKE_NUMBER}, checked this week</dd></div>
        <div><dt>From</dt><dd>{station.name}</dd></div>
        <div><dt>To {to.name}</dt><dd>{minutes} min, about {toMoney(getFare(minutes))} EGP</dd></div>
        <div><dt>Price</dt><dd>{BIKE_PRICE_PER_HOUR} EGP an hour</dd></div>
      </dl>
      {campus.balance < BIKE_MINIMUM && <p className="cp-hint" data-wrong>You need {BIKE_MINIMUM} EGP in your wallet to unlock. You have {toMoney(campus.balance)}.</p>}
      <button type="button" className="cp-button" onClick={() => campus.startRide(station.id, to.id)}>Unlock bike {BIKE_NUMBER}</button>
    </>
  );
}
