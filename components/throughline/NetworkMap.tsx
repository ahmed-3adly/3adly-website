import type { CSSProperties } from "react";
import { Check } from "lucide-react";

import { getLineColor } from "./lines";
import { MAP_LAYOUTS } from "./mapLayouts";
import { formatMoney } from "./money";
import { getName, getOpenCount, RECONCILIATIONS, SOURCES, ZONES } from "./network";

export interface MapSelection {
  kind: "source" | "reconciliation";
  id: string;
}

interface NetworkMapProps {
  selection: MapSelection;
  onSelect: (selection: MapSelection) => void;
}

/** Stations are data sources. A piece of line between two stations is one reconciliation. */
export function NetworkMap({ selection, onSelect }: NetworkMapProps) {
  const isLit = ({ id, a, b }: (typeof RECONCILIATIONS)[number]) => selection.kind === "source" ? [a, b].includes(selection.id) : id === selection.id;
  const lit = RECONCILIATIONS.filter(isLit);
  const isStationLit = (id: string) => id === selection.id || lit.some(({ a, b }) => a === id || b === id);

  return (
    <>
      {MAP_LAYOUTS.map(({ id: layoutId, width, height, zones, stations, routes, tags }) => {
        const place = (x: number, y: number): CSSProperties => ({ left: `${(x / width) * 100}%`, top: `${(y / height) * 100}%` });
        return (
          <div key={layoutId} className="tl-net" data-layout={layoutId} style={{ aspectRatio: `${width} / ${height}` }} role="group" aria-label="Map of data sources and reconciliations">
            <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
              {zones.map((zone, index) => <rect key={ZONES[index].id} className="tl-net-zone" x={zone.x} y={zone.y} width={zone.width} height={zone.height} />)}
              {[...RECONCILIATIONS].sort((first, second) => Number(isLit(first)) - Number(isLit(second))).map((reconciliation) => reconciliation.lines.map((line, index) => (
                <path key={reconciliation.id + line} d={routes[reconciliation.id][index]} style={{ "--tl-route": getLineColor(line) } as CSSProperties} data-lit={isLit(reconciliation)} />
              )))}
              {SOURCES.map(({ id, status }) => {
                const { x, y, width: w, height: h } = stations[id];
                return <rect key={id} className="tl-net-stop" data-status={status} data-lit={isStationLit(id)} x={x - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(w, h) / 2} />;
              })}
            </svg>
            {zones.map(({ label }, index) => <span key={ZONES[index].id} className="tl-net-zone-name" style={place(label.x, label.y)}>{ZONES[index].name}</span>)}
            {SOURCES.map(({ id, name, currency, reportedCents, status }) => {
              const { label } = stations[id];
              return (
                <button key={id} type="button" className="tl-net-label" data-align={label.align} aria-pressed={selection.kind === "source" && id === selection.id} style={place(label.x, label.y)} onClick={() => onSelect({ kind: "source", id })}>
                  <strong>{name}{currency !== "USD" && <em>{currency}</em>}</strong>
                  {status === "attention" ? <span data-alert>Sign in again</span> : <span>{formatMoney(reportedCents)}</span>}
                </button>
              );
            })}
            {RECONCILIATIONS.map((reconciliation) => {
              const openCount = getOpenCount(reconciliation);
              return (
                <button key={reconciliation.id} type="button" className="tl-net-tag" data-open={openCount > 0} aria-pressed={selection.id === reconciliation.id} aria-label={`${getName(reconciliation)}, ${openCount > 0 ? `${openCount} open` : "all matched"}`}
                  style={place(tags[reconciliation.id].x, tags[reconciliation.id].y)} onClick={() => onSelect({ kind: "reconciliation", id: reconciliation.id })}>
                  {openCount > 0 ? <>{openCount}<span> open</span></> : <Check size={15} aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        );
      })}
    </>
  );
}
