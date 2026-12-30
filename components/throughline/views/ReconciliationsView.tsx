"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { CreateReconciliation } from "../CreateReconciliation";
import { DataTable } from "../DataTable";
import { formatCount, formatMoney } from "../money";
import { getMatchedCount, getOpenCount, getTotal, RECONCILIATIONS, type Reconciliation } from "../network";
import { PairName } from "../PairName";
import { toPercent } from "../percent";
import { StatusBar } from "../StatusBar";
import { StatusMark } from "../StatusMark";
import type { NewPair, ViewProps } from "./types";

type Row = Reconciliation | NewPair;
const hasRun = (row: Row): row is Reconciliation => "lastRun" in row;

export function ReconciliationsView({ onNavigate, newPairs = [], onAddPair }: ViewProps) {
  const [isCreating, setIsCreating] = useState(false);

  if (isCreating) {
    const handleCreate = (pair: NewPair) => { onAddPair?.(pair); setIsCreating(false); };
    return <CreateReconciliation onCreate={handleCreate} onCancel={() => setIsCreating(false)} onNavigate={onNavigate} />;
  }

  return (
    <div className="tl-sheet">
      <div className="tl-toolbar">
        <p><b>{formatCount(getTotal(({ total }) => total))}</b> records compared, <b>{getTotal(getOpenCount)}</b> still open</p>
        <button type="button" className="tl-button" data-main onClick={() => setIsCreating(true)}><Plus size={16} aria-hidden="true" />New reconciliation</button>
      </div>
      <StatusBar parts={[
        { status: "matched", count: getTotal(getMatchedCount) },
        { status: "review", count: getTotal(({ review }) => review) },
        { status: "partial", count: getTotal(({ partial }) => partial) },
        { status: "exception", count: getTotal(({ exception }) => exception) },
      ]} />
      <DataTable<Row> caption="Reconciliations" rows={[...newPairs, ...RECONCILIATIONS]} getKey={({ a, b }) => `${a}-${b}`} columns={[
        { label: "Source A : Source B", render: (row) => hasRun(row) ? <button type="button" className="tl-rowlink" onClick={() => onNavigate?.("run", row.id)}><PairName {...row} /></button> : <PairName {...row} /> },
        { label: "Runs", stacked: "labelled", render: ({ frequency }) => frequency },
        { label: "Last run", stacked: "labelled", render: (row) => hasRun(row) ? row.lastRun : "Not yet" },
        { label: "Matched", stacked: "lead", render: (row) => hasRun(row) && <MatchedShare reconciliation={row} /> },
        { label: "Not explained", isNumber: true, stacked: "labelled", render: (row) => hasRun(row) && formatMoney(row.unexplainedCents) },
        { label: "Open", isNumber: true, stacked: "labelled", render: (row) => hasRun(row) ? getOpenCount(row) : <StatusMark status="waiting" /> },
      ]} />
    </div>
  );
}

function MatchedShare({ reconciliation }: { reconciliation: Reconciliation }) {
  const share = toPercent(getMatchedCount(reconciliation), reconciliation.total);
  return <span className="tl-share"><i aria-hidden="true"><i style={{ width: share }} /></i>{share}</span>;
}
