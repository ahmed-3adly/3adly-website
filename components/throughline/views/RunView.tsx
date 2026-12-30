"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";

import { Difference } from "../Difference";
import { formatCount } from "../money";
import { getMatchedCount, getOpenCount, getReconciliation, getSource, MAIN_RECONCILIATION_ID, RECONCILIATIONS } from "../network";
import { PairSelect } from "../PairSelect";
import { toPercent } from "../percent";
import { getRuleResults, LIMITS } from "../runs";
import type { ViewProps } from "./types";

const MS_PER_SECOND = 1000;

export function RunView({ reconciliationId = MAIN_RECONCILIATION_ID, onNavigate }: ViewProps) {
  const [id, setId] = useState(reconciliationId);
  const [runCount, setRunCount] = useState(0);
  const reconciliation = getReconciliation(id);
  const { a, b, total, lastRun, frequency } = reconciliation;
  const [matchedCount, openCount] = [getMatchedCount(reconciliation), getOpenCount(reconciliation)];
  const rules = getRuleResults(reconciliation);
  const facts = {
    Finished: runCount > 0 ? "Just now" : lastRun,
    Runs: frequency,
    Time: `${(rules.reduce((sum, { milliseconds }) => sum + milliseconds, 0) / MS_PER_SECOND).toFixed(1)} seconds`,
    [getSource(a).name]: `${formatCount(getSource(a).rows)} rows`,
    [getSource(b).name]: `${formatCount(getSource(b).rows)} rows`,
  };
  const handlePair = (next?: string) => { if (next) { setId(next); setRunCount(0); } };

  return (
    <div className="tl-run">
      <div className="tl-toolbar">
        <PairSelect pairs={RECONCILIATIONS} value={id} onChange={handlePair} />
        <button type="button" className="tl-button" onClick={() => setRunCount(runCount + 1)}><RotateCw size={16} aria-hidden="true" />Run again</button>
      </div>
      <dl className="tl-facts" aria-live="polite">{Object.entries(facts).map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}</dl>
      <ol className="tl-waterfall" key={`${id}-${runCount}`}>
        {rules.map(({ id: ruleId, isAi, name, detail, matched, milliseconds }, index) => {
          const before = rules.slice(0, index).reduce((sum, rule) => sum + rule.matched, 0);
          return (
            <li key={ruleId}>
              <span><strong>{name}{isAi && <em className="tl-ai">AI</em>}</strong>{detail}</span>
              <span className="tl-track" aria-hidden="true"><i style={{ marginInlineStart: toPercent(before, total), width: toPercent(matched, total) }} /></span>
              <span><b>{formatCount(matched)}</b> matched in {milliseconds} ms</span>
              <span>{formatCount(total - before - matched)} left</span>
            </li>
          );
        })}
        {openCount > 0 && (
          <li data-people>
            <span><strong>You decide</strong>AI is less than {LIMITS.matched}% sure</span>
            <span className="tl-track" aria-hidden="true"><i style={{ marginInlineStart: toPercent(matchedCount, total), width: toPercent(openCount, total) }} /></span>
            <span><b>{openCount}</b> still open</span>
            {onNavigate ? <button type="button" className="tl-textlink" onClick={() => onNavigate("review", id)}>Review them</button> : <span>{toPercent(openCount, total)} of the run</span>}
          </li>
        )}
      </ol>
      <h4>Why the two totals differ</h4>
      <Difference reconciliation={reconciliation} />
    </div>
  );
}
