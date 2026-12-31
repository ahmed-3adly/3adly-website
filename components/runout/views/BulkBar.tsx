"use client";

import { useState } from "react";

interface BulkBarProps {
  count: number;
  /** Packages that are in a store now, across the picked releases. */
  liveCount: number;
  onSend: () => void;
  onTakeDown: () => void;
  onClear: () => void;
}

export function BulkBar({ count, liveCount, onSend, onTakeDown, onClear }: BulkBarProps) {
  const [isAsking, setIsAsking] = useState(false);
  if (isAsking) {
    return (
      <div className="ro-bulk" data-danger>
        <p>{liveCount === 1 ? "1 package leaves" : `${liveCount} packages leave`} the stores. People will not find the music there any more.</p>
        <button type="button" className="ro-button" data-danger onClick={() => { onTakeDown(); setIsAsking(false); }}>Take them down</button>
        <button type="button" className="ro-button" data-quiet onClick={() => setIsAsking(false)}>Keep them</button>
      </div>
    );
  }
  return (
    <div className="ro-bulk">
      <p><strong>{count} selected</strong></p>
      <button type="button" className="ro-button" onClick={onSend}>Send to stores</button>
      <button type="button" className="ro-button" data-quiet disabled={!liveCount} onClick={() => setIsAsking(true)}>Take down</button>
      <button type="button" className="ro-button" data-quiet onClick={onClear}>Clear</button>
    </div>
  );
}
