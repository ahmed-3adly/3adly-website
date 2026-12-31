"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface PanelProps {
  title: string;
  note: string;
  onClose: () => void;
  children: ReactNode;
}

const ICON_SIZE = 18;

export function Panel({ title, note, onClose, children }: PanelProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    // Some panels are open when the screen loads. Focus moves only when a person opened one from the list.
    if (document.activeElement?.closest(".ro-list")) heading.current?.focus({ preventScroll: true });
  }, [title]);

  return (
    <aside className="ro-panel" aria-label={title}>
      <header>
        <div><h4 ref={heading} tabIndex={-1}>{title}</h4><p>{note}</p></div>
        <button type="button" className="ro-icon" onClick={onClose} aria-label="Close details"><X size={ICON_SIZE} strokeWidth={1.75} /></button>
      </header>
      {children}
    </aside>
  );
}
