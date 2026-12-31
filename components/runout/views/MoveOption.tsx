"use client";

import { useState } from "react";

import { toCount } from "../words";

interface MoveOptionProps {
  option: string;
  count: number;
  usedIn: string;
  others: string[];
  onMove: (to: string) => void;
  onCancel: () => void;
}

/** Deleting a word never leaves records with a hole: they move to another word first. */
export function MoveOption({ option, count, usedIn, others, onMove, onCancel }: MoveOptionProps) {
  const [to, setTo] = useState(others[0]);
  return (
    <div className="ro-inline-form ro-ask">
      <p>{count ? `Used by ${toCount(count, usedIn)}: “${option}”. Choose the new word.` : `Nothing uses “${option}”.`}</p>
      {count > 0 && <select aria-label="New word" value={to} onChange={(event) => setTo(event.target.value)}>{others.map((name) => <option key={name}>{name}</option>)}</select>}
      <button type="button" className="ro-button" data-danger onClick={() => onMove(to)}>{count ? "Move and delete" : "Delete"}</button>
      <button type="button" className="ro-button" data-quiet onClick={onCancel}>Keep it</button>
    </div>
  );
}
