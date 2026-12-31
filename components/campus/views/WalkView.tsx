import { getBuilding, getTrip } from "../campus";
import { CampusPlan } from "../CampusPlan";
import { toClock } from "../format";
import type { Campus } from "../useCampus";

export function WalkView({ campus }: { campus: Campus }) {
  const { walk, now, hasArrived, plan } = campus;
  if (!walk) return <p className="cp-empty">No walk right now. Choose a place on the map.</p>;
  const from = getBuilding(walk.fromId);
  const to = getBuilding(walk.toId);
  const total = getTrip(from, to).walk;
  const left = Math.max(0, total - (now - walk.startedAt));
  const next = plan.find(({ buildingId, end }) => buildingId === walk.toId && end > now);
  return (
    <>
      <CampusPlan from={from} to={to} part={(now - walk.startedAt) / total} />
      <section className="cp-ride" data-light><p>{hasArrived ? "You are at" : "Walking to"} {to.name.toLowerCase()}</p>{!hasArrived && <strong>{left}<small>min</small></strong>}{next && <p>{next.name}, {toClock(next.start)}. {next.detail}</p>}</section>
      <button type="button" className="cp-button" data-quiet={!hasArrived || undefined} onClick={campus.endWalk}>{hasArrived ? "Done" : "Stop"}</button>
    </>
  );
}
