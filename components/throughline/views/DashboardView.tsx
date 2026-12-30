"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { DataTable } from "../DataTable";
import { Difference } from "../Difference";
import { LedgerChart } from "../LedgerChart";
import { LineName } from "../LineName";
import { LINES } from "../lines";
import { getMatchedCount, getName, getOpenCount, getReconciliation, getSource, getTotal, MAIN_RECONCILIATION_ID, RECONCILIATIONS, SOURCES, type Source } from "../network";
import { NetworkMap, type MapSelection } from "../NetworkMap";
import { PairName } from "../PairName";
import { toPercent } from "../percent";
import { SourceDetail } from "../SourceDetail";
import { SourceName } from "../SourceName";
import { StatusMark } from "../StatusMark";
import type { ViewProps } from "./types";

const TASK_COUNT = 5;
const SOURCE_COUNT = 4;
const needsAttention = ({ status }: Source) => status === "attention";
const TOP_SOURCES = [...SOURCES].sort((first, second) => Number(needsAttention(second)) - Number(needsAttention(first))).slice(0, SOURCE_COUNT);
const TASKS = [...RECONCILIATIONS].sort((first, second) => getOpenCount(second) - getOpenCount(first)).slice(0, TASK_COUNT);

export function DashboardView({ onNavigate }: ViewProps) {
  const [selection, setSelection] = useState<MapSelection>({ kind: "reconciliation", id: MAIN_RECONCILIATION_ID });

  return (
    <div className="tl-dash">
      <section className="tl-dash-map">
        <p className="tl-map-key">{LINES.map(({ id, name }) => <LineName key={id} line={id}>{name}</LineName>)}<span>Pick a stop to see a source, or a number to see what is open between two.</span></p>
        <NetworkMap selection={selection} onSelect={setSelection} />
      </section>

      <section>
        {selection.kind === "source"
          ? <SourceDetail source={getSource(selection.id)} onNavigate={onNavigate} />
          : <PairSummary id={selection.id} onNavigate={onNavigate} />}
      </section>

      <section>
        <h4>{getTotal(getOpenCount)} need a person</h4>
        <ul className="tl-links" data-ruled="true">
          {TASKS.map((reconciliation) => (
            <li key={reconciliation.id}><button type="button" onClick={() => onNavigate?.("review", reconciliation.id)}>
              <b>{getOpenCount(reconciliation)}</b><PairName {...reconciliation} /><ArrowRight size={16} aria-hidden="true" />
            </button></li>
          ))}
        </ul>
      </section>

      <LedgerChart />

      <section>
        <div className="tl-section-head"><h4>Data sources</h4><button type="button" className="tl-textlink" onClick={() => onNavigate?.("sources")}>All {SOURCES.length} sources</button></div>
        <DataTable caption="Data sources" rows={TOP_SOURCES} getKey={({ id }) => id} columns={[
          { label: "Source", render: ({ id }) => <SourceName id={id} /> },
          { label: "Last sync", stacked: "lead", render: (source) => needsAttention(source) ? <StatusMark status={source.status} /> : source.sync },
        ]} />
      </section>
    </div>
  );
}

function PairSummary({ id, onNavigate }: { id: string } & Pick<ViewProps, "onNavigate">) {
  const reconciliation = getReconciliation(id);
  const openCount = getOpenCount(reconciliation);
  const matchedCount = getMatchedCount(reconciliation);
  return (
    <>
      <div className="tl-section-head">
        <h4>{getName(reconciliation)}</h4>
        <p>{toPercent(matchedCount, reconciliation.total)} matched, {reconciliation.frequency.toLowerCase()}</p>
      </div>
      <Difference reconciliation={reconciliation} />
      <div className="tl-decide">
        <button type="button" className="tl-button" onClick={() => onNavigate?.("run", id)}>See the last run</button>
        {openCount > 0 && <button type="button" className="tl-button" data-main onClick={() => onNavigate?.("review", id)}>Review {openCount} open</button>}
      </div>
    </>
  );
}
