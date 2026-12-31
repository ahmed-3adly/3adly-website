"use client";

import { useState, type FormEvent } from "react";
import { RotateCw } from "lucide-react";

import { getFreeUpc, getUpcProblem } from "../codes";
import type { Fix } from "../deliveries";
import { useDesk } from "../DeskProvider";

interface FixFormProps {
  fix: Fix;
  onSend: (newValue?: string) => void;
}

const ICON_SIZE = 17;

/** Asks only for the thing that blocks the release. */
export function FixForm({ fix, onSend }: FixFormProps) {
  const { desk } = useDesk();
  const [value, setValue] = useState(fix.kind === "none" ? "" : fix.current);
  const usedCodes = desk.releases.map(({ upc }) => upc);
  const [problem, setProblem] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = fix.kind === "code" ? getUpcProblem(value, usedCodes) : null;
    setProblem(found);
    if (!found) onSend(fix.kind === "none" ? undefined : value);
  };
  const isFileRefused = fix.kind === "file" && !fix.options.find(({ name }) => name === value)?.isAccepted;

  return (
    <form className="ro-fix" onSubmit={handleSubmit}>
      {fix.kind === "code" && (
        <div className="ro-input">
          <label htmlFor="ro-new-code">New release code ({fix.field})</label>
          <input id="ro-new-code" inputMode="numeric" value={value} aria-invalid={Boolean(problem)} aria-describedby="ro-code-help" onChange={(event) => { setValue(event.target.value.trim()); setProblem(null); }} />
          <p id="ro-code-help" role="status" data-bad={Boolean(problem)}>{problem ?? "13 digits. We check it before it leaves."}</p>
          <button type="button" className="ro-link" onClick={() => { setValue(getFreeUpc(usedCodes)); setProblem(null); }}>Use the next free code</button>
        </div>
      )}
      {fix.kind === "file" && (
        <fieldset className="ro-choices">
          <legend>{fix.field}</legend>
          {fix.options.map(({ name, detail, isAccepted }) => (
            <label key={name}><input type="radio" name="ro-file" value={name} checked={name === value} onChange={() => setValue(name)} /><span><strong>{name}</strong><small>{detail}, {isAccepted ? "large enough" : "too small"}</small></span></label>
          ))}
        </fieldset>
      )}
      <button type="submit" className="ro-button" disabled={isFileRefused}><RotateCw size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />{fix.kind === "none" ? "Send again" : "Save and send again"}</button>
    </form>
  );
}
