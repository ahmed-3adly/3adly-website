import { useState } from "react";
import { CircleHelp } from "lucide-react";

import { BIKE_PRICE_PER_HOUR, getBuilding, getNearStations, getStation } from "../campus";
import { CampusPlan } from "../CampusPlan";
import { toCount, toMoney } from "../format";
import { Row } from "../Row";
import type { Campus } from "../useCampus";

export function BikesView({ campus }: { campus: Campus }) {
  const { now, plan, positionId } = campus;
  // The map opens this screen with "station>building", so the ride already knows its end.
  const [askedStation, askedBuilding] = (campus.here.id ?? "").split(">");
  const nextStop = plan.find(({ start }) => start > now)?.buildingId ?? "library";
  const to = getBuilding(askedBuilding || nextStop);
  const [stationId, setStationId] = useState(askedStation || (getNearStations(getBuilding(positionId)).find(({ bikes }) => bikes > 0)?.id ?? "b-gate"));
  const station = getStation(stationId);
  const rides = campus.payments.filter(({ service }) => service === "bikes");
  if (campus.ride) return <p className="cp-empty">You already have a bike. Open the ride in the bar below.</p>;

  return (
    <>
      <CampusPlan station={station} from={getBuilding(station.buildingId)} to={to} onStation={({ id }) => setStationId(id)} />
      <section className="cp-station"><div><h4>{station.name}</h4><p>{toCount(station.bikes, "bike")}, {toCount(station.docks - station.bikes, "free dock")}</p></div><p><strong>{BIKE_PRICE_PER_HOUR}</strong> EGP an hour</p></section>
      <button type="button" className="cp-button" disabled={station.bikes === 0} onClick={() => campus.open("scan", `${station.id}>${to.id}`)}>{station.bikes === 0 ? "No bikes here" : "Scan a bike"}</button>
      <p className="cp-hint">Way to {to.name.toLowerCase()}. You pay by the minute, when you park.</p>
      <ul className="cp-list"><Row lead={<CircleHelp size={19} aria-hidden="true" />} title="How bikes work" detail="Four short steps" onOpen={() => campus.open("bikehelp")} /></ul>
      <h4 className="cp-title">Your rides</h4>
      <ul className="cp-list">{rides.map(({ id, detail, day, amount }) => <Row key={id} title={detail} detail={day} end={<b>{toMoney(-amount)} EGP</b>} onOpen={() => campus.open("receipt", id)} />)}</ul>
    </>
  );
}
