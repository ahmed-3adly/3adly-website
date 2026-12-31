"use client";

import { useId, useState, type FormEvent } from "react";

import type { ImportRow } from "./useImporter";

interface ImportProblemProps {
  row: ImportRow;
  problem: NonNullable<ImportRow["problem"]>;
  onRetry: (value: string) => string | null;
}

export function ImportProblem({ row, problem, onRetry }: ImportProblemProps) {
  const [value, setValue] = useState(problem.found);
  const [wrong, setWrong] = useState<string | null>(null);
  const id = useId();
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setWrong(onRetry(value));
  };

  return (
    <li className="ro-problem">
      <div><strong>{row.title}</strong><small>{row.artist}</small><p>{problem.message}</p></div>
      <form onSubmit={handleSubmit}>
        <div className="ro-input">
          <label htmlFor={id}>{problem.field}</label>
          <input id={id} value={value} aria-invalid={Boolean(wrong)} aria-describedby={`${id}-help`} onChange={(event) => { setValue(event.target.value.trim()); setWrong(null); }} />
          <p id={`${id}-help`} role="status" data-bad={Boolean(wrong)}>{wrong}</p>
          <p>Suggested: <button type="button" className="ro-link" onClick={() => { setValue(problem.suggestion); setWrong(null); }}>{problem.suggestion}</button></p>
        </div>
        <button type="submit" className="ro-button">Save and retry</button>
      </form>
    </li>
  );
}
