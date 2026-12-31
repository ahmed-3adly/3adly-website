"use client";

import { useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";

interface InlineEditProps {
  label: string;
  value: string;
  /** Returns what is wrong, or null. */
  check?: (value: string) => string | null;
  onSave: (value: string) => void;
}

const ICON_SIZE = 17;

/** Click the word, change it, press Enter. Escape puts the old one back. */
export function InlineEdit({ label, value, check, onSave }: InlineEditProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const close = () => { setDraft(null); setProblem(null); };
  if (draft === null) return <button type="button" className="ro-inline" data-empty={!value} aria-label={`Edit ${label}: ${value || "not set"}`} onClick={() => setDraft(value)}>{value || "Not set"}</button>;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next = draft.trim();
    const found = next === value ? null : (check?.(next) ?? null);
    setProblem(found);
    if (found) return;
    if (next !== value) onSave(next);
    close();
  };
  return (
    <form className="ro-inline-edit" onSubmit={handleSubmit} onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
      <input autoFocus aria-label={label} aria-invalid={Boolean(problem)} value={draft} onChange={(event) => { setDraft(event.target.value); setProblem(null); }} />
      <button type="submit" className="ro-icon" aria-label="Save"><Check size={ICON_SIZE} strokeWidth={2} /></button>
      <button type="button" className="ro-icon" aria-label="Cancel" onClick={close}><X size={ICON_SIZE} strokeWidth={1.75} /></button>
      {problem && <p role="status">{problem}</p>}
    </form>
  );
}
