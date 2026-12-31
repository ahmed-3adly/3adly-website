"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

import { CampusPhone } from "../CampusPhone";

const VISIBLE_PART = 0.4;

/** The intro waits until the reader can see the phone. */
export function FirstMinute() {
  const [isSeen, setIsSeen] = useState(false);
  const [run, setRun] = useState(0);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsSeen(true); }, { threshold: VISIBLE_PART });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frame} className="cp-first-minute" data-waiting={!isSeen || undefined}>
      <CampusPhone key={run} setup="welcome" label="Campus, opened for the first time" />
      <button type="button" onClick={() => setRun(run + 1)}><RotateCcw size={18} aria-hidden="true" />Start again</button>
    </div>
  );
}
