"use client";

import { useState } from "react";

import { ConfidenceLimits } from "./ConfidenceLimits";
import { findPair, getName } from "./network";
import { getExpectedDifferences, LIMITS } from "./runs";
import { SourcePicker } from "./SourcePicker";
import type { NewPair, ViewProps } from "./views/types";

const FREQUENCIES = ["Every day", "Every 12 hours", "Every week", "Every 2 weeks", "Every month"];

interface CreateReconciliationProps extends Pick<ViewProps, "onNavigate"> {
  onCreate?: (pair: NewPair) => void;
  onCancel?: () => void;
}

export function CreateReconciliation({ onCreate, onCancel, onNavigate }: CreateReconciliationProps) {
  const [a, setA] = useState<string | undefined>("wallet");
  const [b, setB] = useState<string>();
  const [frequency, setFrequency] = useState(FREQUENCIES[0]);
  const [limits, setLimits] = useState(LIMITS);
  const [isCreated, setIsCreated] = useState(false);

  const pair = a && b ? { a, b } : undefined;
  const existing = pair && findPair(pair.a, pair.b);

  const handleCreate = () => {
    if (!pair) return;
    setIsCreated(true);
    onCreate?.({ ...pair, frequency });
  };
  const handleReset = () => { setB(undefined); setIsCreated(false); };

  if (pair && isCreated) {
    return (
      <div className="tl-created">
        <p className="tl-lead" role="status"><strong>{getName(pair)}</strong>Created. It runs {frequency.toLowerCase()}, and the first run starts at the next sync.</p>
        <button type="button" autoFocus className="tl-button" onClick={handleReset}>Create another</button>
      </div>
    );
  }

  return (
    <div className="tl-create">
      <SourcePicker side="A" value={a} takenId={b} onChange={setA} />
      <SourcePicker side="B" value={b} takenId={a} onChange={setB} />
      <div className="tl-create-settings">
        <p className="tl-lead" aria-live="polite"><strong>{pair ? getName(pair) : "Pick two sources"}</strong>{pair ? getExpectedDifferences(pair.a, pair.b) : "Any source can be compared with any other."}</p>
        <label className="tl-field">Run<select value={frequency} onChange={({ target }) => setFrequency(target.value)}>{FREQUENCIES.map((option) => <option key={option}>{option}</option>)}</select></label>
        <ConfidenceLimits limits={limits} onChange={setLimits} />
        <div className="tl-decide">
          {existing && <p role="status">You already compare these two.</p>}
          {onCancel && <button type="button" className="tl-button" onClick={onCancel}>Cancel</button>}
          {existing && onNavigate
            ? <button type="button" className="tl-button" data-main onClick={() => onNavigate("run", existing.id)}>Open it</button>
            : <button type="button" className="tl-button" data-main disabled={!pair || Boolean(existing)} onClick={handleCreate}>Create reconciliation</button>}
        </div>
      </div>
    </div>
  );
}
