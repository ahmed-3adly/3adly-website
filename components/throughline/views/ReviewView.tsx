"use client";

import { Fragment, useRef, useState, type KeyboardEvent } from "react";
import { Check, CircleAlert, Undo2 } from "lucide-react";

import { getTotals, MATCHES, type Match } from "../matches";
import { MatchLines } from "../MatchLines";
import { formatMoney } from "../money";
import { getName, getOpenCount, getReconciliation, RECONCILIATIONS } from "../network";
import { PairSelect } from "../PairSelect";
import { SourceName } from "../SourceName";
import { StatusMark, type Status } from "../StatusMark";
import type { ViewProps } from "./types";

type Decision = Extract<Status, "matched" | "partial" | "unreconciled">;

interface Review {
  excludedIds: string[];
  decision?: Decision;
}

const NEW_REVIEW: Review = { excludedIds: [] };
const APPROVE_KEY = "a";
const REJECT_KEY = "r";
const ICON_SIZE = 16;
const OPEN_PAIRS = RECONCILIATIONS.filter((reconciliation) => getOpenCount(reconciliation) > 0);
const DECISION_NOTES: Record<Decision, string> = {
  matched: "Approved. The ledger is updated.",
  partial: "Saved as partial. The rest stays open.",
  unreconciled: "Not matched. Both sides are unreconciled again.",
};

export function ReviewView({ reconciliationId }: ViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [pairId, setPairId] = useState(reconciliationId);
  const queue = MATCHES.filter((one) => !pairId || one.reconciliationId === pairId);
  const [currentId, setCurrentId] = useState(queue[0]?.id);
  const [reviews, setReviews] = useState<Record<string, Review>>({});

  const match = queue.find(({ id }) => id === currentId) ?? queue[0] ?? MATCHES[0];
  const pair = getReconciliation(match.reconciliationId);
  const review = reviews[match.id] ?? NEW_REVIEW;
  const { aCents, bCents, differenceCents: difference } = getTotals(match, review.excludedIds);
  const hasNoMatch = match.b.length === 0;
  const canApprove = difference === 0 && !review.decision;
  const nextMatch = queue.find(({ id }) => id !== match.id && !reviews[id]?.decision);

  const updateReview = (change: Partial<Review>) => setReviews({ ...reviews, [match.id]: { ...review, ...change } });
  const decide = (decision: Decision) => updateReview({ decision });

  // Undo and Next disappear when pressed, so focus moves to the queue.
  const focusInQueue = (id: string) => rootRef.current?.querySelector<HTMLButtonElement>(`[data-match="${id}"]`)?.focus();
  const handleUndo = () => { updateReview({ decision: undefined }); focusInQueue(match.id); };
  const handleNext = (id: string) => { setCurrentId(id); focusInQueue(id); };

  const togglePayment = (id: string) => {
    const { excludedIds } = review;
    updateReview({ excludedIds: excludedIds.includes(id) ? excludedIds.filter((other) => other !== id) : [...excludedIds, id] });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey || review.decision) return;
    const key = event.key.toLowerCase();
    if (key === APPROVE_KEY && canApprove) decide("matched");
    if (key === REJECT_KEY) decide("unreconciled");
  };

  return (
    <div className="tl-review" ref={rootRef} onKeyDown={handleKeyDown}>
      <div className="tl-toolbar">
        <PairSelect pairs={OPEN_PAIRS} value={pairId} allLabel="All reconciliations" onChange={setPairId} />
        <p>{queue.length} sample {queue.length === 1 ? "match" : "matches"} to try</p>
      </div>
      <ul className="tl-queue" aria-label="Matches to review">
        {queue.map(({ id, a, reconciliationId: ownerId, confidence }) => (
          <li key={id}>
            <button type="button" data-match={id} aria-current={id === match.id} onClick={() => setCurrentId(id)}>
              <span><b>{formatMoney(a.reduce((sum, { cents }) => sum + cents, 0))}</b>{confidence ? `${confidence}%` : "None"}</span>
              {reviews[id]?.decision ? <StatusMark status={reviews[id].decision} /> : <span>{getName(getReconciliation(ownerId))}</span>}
            </button>
          </li>
        ))}
      </ul>

      <div className="tl-review-main">
        <div className="tl-review-head"><h4>{match.title}</h4><StatusMark status={review.decision ?? (hasNoMatch ? "exception" : "review")} /></div>
        <div className="tl-review-sides"><SourceName id={pair.a} side="A" /><span>{match.relation}</span><SourceName id={pair.b} side="B" /></div>
        <MatchLines match={match} excludedIds={review.excludedIds} renderControl={({ id }) => (
          <input type="checkbox" checked={!review.excludedIds.includes(id)} disabled={Boolean(review.decision)} onChange={() => togglePayment(id)} />
        )} />
        <dl className="tl-totals" data-balanced={difference === 0} aria-live="polite">
          <div><dt>Source A</dt><dd>{formatMoney(aCents)}</dd></div>
          <div><dt>Source B</dt><dd>{formatMoney(bCents)}</dd></div>
          {match.gap && <div><dt>{match.gap.label}</dt><dd>{formatMoney(match.gap.cents)}</dd></div>}
          <div><dt>{difference === 0 ? "Both sides agree" : "Still to explain"}</dt><dd>{formatMoney(Math.abs(difference))}</dd></div>
        </dl>
      </div>

      <Evidence match={match} />

      <div className="tl-decide">
        {/* Separate keys give each state new buttons, so autoFocus runs. */}
        {review.decision ? (
          <Fragment key="decided">
            <p role="status">{DECISION_NOTES[review.decision]}</p>
            <button type="button" autoFocus className="tl-button" onClick={handleUndo}><Undo2 size={ICON_SIZE} aria-hidden="true" />Undo</button>
            {nextMatch && <button type="button" className="tl-button" data-main onClick={() => handleNext(nextMatch.id)}>Next match</button>}
          </Fragment>
        ) : (
          <Fragment key="open">
            <button type="button" className="tl-button" onClick={() => decide("unreconciled")}>{hasNoMatch ? "Leave unreconciled" : "Reject match"}<kbd>R</kbd></button>
            {difference !== 0 && !hasNoMatch && <button type="button" className="tl-button" onClick={() => decide("partial")}>Keep as partial</button>}
            <button type="button" className="tl-button" data-main disabled={!canApprove} onClick={() => decide("matched")}>{getApproveLabel(match, difference)}<kbd>A</kbd></button>
          </Fragment>
        )}
      </div>
    </div>
  );
}

function getApproveLabel({ gap }: Match, difference: number): string {
  if (difference !== 0) return `${formatMoney(Math.abs(difference))} to explain`;
  return gap ? `Approve and record ${gap.label.toLowerCase()}` : "Approve match";
}

function Evidence({ match: { confidence, advice, signals } }: { match: Match }) {
  return (
    <div className="tl-evidence">
      <h4>{confidence ? "Why the AI suggests this" : "Why the AI found no match"}</h4>
      <p>{confidence ? `${confidence}% sure` : "No match"}<span>{advice}</span></p>
      <ul>
        {signals.map(({ label, detail, isPassed }) => (
          <li key={label} data-passed={isPassed}>
            {isPassed ? <Check size={ICON_SIZE} aria-label="Fits" /> : <CircleAlert size={ICON_SIZE} aria-label="Does not fit" />}
            <span><strong>{label}</strong>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
