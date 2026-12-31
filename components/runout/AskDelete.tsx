"use client";

import { useState } from "react";

interface AskDeleteProps {
  label: string;
  warning: string;
  confirm: string;
  onConfirm: () => void;
}

/** Nothing leaves with one click: the button first says what will happen. */
export function AskDelete({ label, warning, confirm, onConfirm }: AskDeleteProps) {
  const [isAsking, setIsAsking] = useState(false);
  if (!isAsking) return <button type="button" className="ro-link" onClick={() => setIsAsking(true)}>{label}</button>;
  return (
    <div className="ro-ask">
      <p>{warning}</p>
      <button type="button" className="ro-button" data-danger onClick={() => { onConfirm(); setIsAsking(false); }}>{confirm}</button>
      <button type="button" className="ro-button" data-quiet onClick={() => setIsAsking(false)}>Keep it</button>
    </div>
  );
}
