"use client";

import { useState } from "react";

import { CampusPhone } from "../CampusPhone";
import { toClock } from "../format";
import { type MomentId, MOMENTS } from "../moments";

const FIRST: MomentId = "bus";

/** The page's main demo: pick an hour and the same phone answers a different question. */
export function DayPhone() {
  const [moment, setMoment] = useState<MomentId>(FIRST);
  /** Pressing an hour again starts it from the beginning. */
  const [run, setRun] = useState(0);
  return (
    <div className="cp-day-phone">
      <div className="cp-moments" role="group" aria-label="Time of day">
        {MOMENTS.map(({ id, time, name }) => <button key={id} type="button" aria-pressed={id === moment} onClick={() => { setMoment(id); setRun(run + 1); }}><time>{toClock(time)}</time><span>{name}</span></button>)}
      </div>
      <CampusPhone key={run} isOpening={run === 0} moment={moment} label="Campus app, working" />
    </div>
  );
}
