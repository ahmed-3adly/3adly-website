"use client";

import { useState } from "react";
import Image from "next/image";

import { RELEASES } from "../catalog";
import { JOURNEY } from "./content";

const CENTER = 260;
const OUTER_RADIUS = 250;
const RING_GAP = 34;
const [{ cover: LABEL_PICTURE }] = RELEASES;
const LABEL_PIXELS = 300;
const FINE_GROOVES = 24;
const FINE_GAP = 7;

/** A record: the song moves from the outer ring to the center. */
export function SongJourney() {
  const [active, setActive] = useState(0);
  const stop = JOURNEY[active];

  return (
    <div className="ro-journey">
      <div className="ro-record">
      <svg viewBox="0 0 520 520" aria-hidden="true">
        {Array.from({ length: FINE_GROOVES }, (_, index) => <circle key={index} cx={CENTER} cy={CENTER} r={OUTER_RADIUS - index * FINE_GAP} className="ro-fine" />)}
        {JOURNEY.map(({ name }, index) => (
          <g key={name} data-state={index < active ? "done" : index === active ? "now" : "next"} onClick={() => setActive(index)}>
            <circle cx={CENTER} cy={CENTER} r={OUTER_RADIUS - index * RING_GAP} className="ro-hit" />
            <circle cx={CENTER} cy={CENTER} r={OUTER_RADIUS - index * RING_GAP} pathLength={100} className="ro-path" transform={`rotate(-90 ${CENTER} ${CENTER})`} />
          </g>
        ))}
      </svg>
      <Image src={LABEL_PICTURE.src} alt="" width={LABEL_PIXELS} height={LABEL_PIXELS} priority />
      </div>
      <div className="ro-journey-text">
        <ol>{JOURNEY.map(({ name }, index) => <li key={name}><button type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{name}</button></li>)}</ol>
        <p aria-live="polite"><strong>{stop.codes}</strong>{stop.text}</p>
      </div>
    </div>
  );
}
