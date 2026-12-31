import { getBuilding, getNearStations } from "../campus";
import { toCount } from "../format";
import { Row } from "../Row";
import type { Campus } from "../useCampus";

export function DockSheet({ campus }: { campus: Campus }) {
  const to = getBuilding(campus.ride?.toId ?? campus.positionId);
  return <ul className="cp-list">{getNearStations(to).map(({ id, name, bikes, docks }, index) => <Row key={id} title={name} detail={index === 0 ? `Closest to ${to.name.toLowerCase()}, ${toCount(docks - bikes, "free dock")}` : toCount(docks - bikes, "free dock")} onOpen={() => campus.endRide(id)} />)}</ul>;
}
