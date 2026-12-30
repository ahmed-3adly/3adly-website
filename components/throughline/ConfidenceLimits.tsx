"use client";

import { LIMITS } from "./runs";

export type Limits = typeof LIMITS;

const RANGE = { min: 40, max: 100 };
const MIN_GAP = 5;
/** Sample confidence of twenty suggestions. */
const SAMPLE_SCORES = [100, 100, 100, 99, 99, 98, 98, 97, 96, 95, 94, 92, 91, 90, 88, 79, 74, 62, 51, 44];

interface ConfidenceLimitsProps {
  limits: Limits;
  onChange: (limits: Limits) => void;
}

/** Two limits make three groups: matched alone, checked by a person, sent to exceptions. */
export function ConfidenceLimits({ limits, onChange }: ConfidenceLimitsProps) {
  const toGroup = (score: number) => {
    if (score >= limits.matched) return "matched";
    return score < limits.exception ? "exception" : "review";
  };
  const count = (group: string) => SAMPLE_SCORES.filter((score) => toGroup(score) === group).length;

  return (
    <div className="tl-limits">
      <label className="tl-range">
        <span>Match alone from <b>{limits.matched}%</b></span>
        <input type="range" min={RANGE.min} max={RANGE.max} value={limits.matched} onChange={({ target }) => onChange({ ...limits, matched: Math.max(Number(target.value), limits.exception + MIN_GAP) })} />
      </label>
      <label className="tl-range">
        <span>Exception below <b>{limits.exception}%</b></span>
        <input type="range" min={RANGE.min} max={RANGE.max} value={limits.exception} onChange={({ target }) => onChange({ ...limits, exception: Math.min(Number(target.value), limits.matched - MIN_GAP) })} />
      </label>
      <p className="tl-dots" aria-hidden="true">{SAMPLE_SCORES.map((score, index) => <i key={index} data-group={toGroup(score)} />)}</p>
      <p aria-live="polite">Of {SAMPLE_SCORES.length} sample suggestions, <b>{count("matched")}</b> match alone, <b>{count("review")}</b> wait for you and <b>{count("exception")}</b> become exceptions.</p>
    </div>
  );
}
