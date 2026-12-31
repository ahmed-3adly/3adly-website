import { type BikeStation, type Building, BUILDINGS, getPointOn, getRoute, PLAN, STATIONS } from "./campus";

interface CampusPlanProps {
  from?: Building;
  to?: Building;
  /** How much of the way is done, 0 to 1. */
  part?: number;
  /** Buildings with something of the student's in them today. */
  busyIds?: string[];
  station?: BikeStation;
  onBuilding?: (building: Building) => void;
  onStation?: (station: BikeStation) => void;
}

const toPercent = (value: number, total: number) => `${(value / total) * 100}%`;
const toBox = ([x, y, width, height]: Building["box"]) => ({ left: toPercent(x, PLAN.width), top: toPercent(y, PLAN.height), width: toPercent(width, PLAN.width), height: toPercent(height, PLAN.height) });
const toPath = (points: number[][]) => `M${points.map((point) => point.join(" ")).join("L")}`;

export function CampusPlan({ from, to, part, busyIds = [], station, onBuilding, onStation }: CampusPlanProps) {
  const route = from && to && from !== to ? getRoute(from, to) : null;
  const person = route ? getPointOn(route, part ?? 0) : null;
  return (
    <div className="cp-plan">
      <svg viewBox={`0 0 ${PLAN.width} ${PLAN.height}`} aria-hidden="true">
        <rect className="cp-plan-court" x="106" y="110" width="120" height="74" rx="14" />
        <path className="cp-plan-paths" d={BUILDINGS.map(({ way }) => toPath(way)).join("")} />
        <rect className="cp-plan-paths" x="90" y="94" width="152" height="106" rx="3" />
        {route && <path className="cp-plan-way" d={toPath(route)} />}
      </svg>
      {BUILDINGS.map((building) => {
        const { id, name, box } = building;
        const isOn = building === to;
        if (!onBuilding) return <span key={id} className="cp-building" style={toBox(box)} data-on={isOn || undefined} data-small={onStation && true}>{!onStation && name}</span>;
        return <button key={id} type="button" className="cp-building" style={toBox(box)} aria-pressed={isOn} data-on={isOn || undefined} data-busy={busyIds.includes(id) || undefined} onClick={() => onBuilding(building)}>{name}</button>;
      })}
      {onStation && STATIONS.map((item) => (
        <button key={item.id} type="button" className="cp-dock" style={{ left: toPercent(item.point[0], PLAN.width), top: toPercent(item.point[1], PLAN.height) }} aria-pressed={item.id === station?.id} aria-label={`${item.name}, ${item.bikes} bikes`} onClick={() => onStation(item)}>{item.bikes}</button>
      ))}
      {person && <svg className="cp-plan-top" viewBox={`0 0 ${PLAN.width} ${PLAN.height}`} aria-hidden="true"><circle className="cp-plan-person" cx={person[0]} cy={person[1]} r="8" /></svg>}
    </div>
  );
}
