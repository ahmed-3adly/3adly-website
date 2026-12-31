import { getBuilding, getFare, getStation, getTrip } from "../campus";
import { CampusPlan } from "../CampusPlan";
import { toMoney } from "../format";
import type { Campus } from "../useCampus";

export function RideView({ campus }: { campus: Campus }) {
  const { ride, now } = campus;
  if (!ride) return <p className="cp-empty">This ride is finished. The receipt is in your wallet.</p>;
  const from = getBuilding(getStation(ride.fromId).buildingId);
  const to = getBuilding(ride.toId);
  const minutes = now - ride.startedAt;
  return (
    <>
      <CampusPlan from={from} to={to} part={minutes / getTrip(from, to).bike} />
      <section className="cp-ride"><p>Riding to {to.name.toLowerCase()}</p><strong>{minutes}<small>min</small></strong><p>{toMoney(getFare(minutes))} EGP so far</p></section>
      <button type="button" className="cp-button" onClick={() => campus.setSheet({ kind: "dock" })}>Park the bike</button>
      <p className="cp-hint">Here one second is one minute. Use the rest of the app: the ride stays with you.</p>
    </>
  );
}
