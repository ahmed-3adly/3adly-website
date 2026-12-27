"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { RotateCcw } from "lucide-react";

import { GrosyPhone } from "../GrosyPhone";
import type { Lang } from "../catalog";

const LANGS: Lang[] = ["en", "ar"];
const BEATS = [
  { title: "Drop", body: "A lemon falls, lands and opens into the G. The leaf hangs loose, so it swings and settles last." },
  { title: "Fill", body: "Three items land one after another. The basket dips only when each one touches it." },
  { title: "Print", body: "The receipt feeds out in short pulls, with delivery already on it." },
  { title: "Arrive", body: "The route draws to the door, then the light comes on. In Arabic the journey runs right to left." },
];

export function OnboardingShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [run, setRun] = useState(0);
  return (
    <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-start">
      <div>
        <ol className="space-y-6">
          {BEATS.map((beat) => (
            <li key={beat.title} className="max-w-[42ch]">
              <strong className="block text-fg-primary font-syne text-xl">{beat.title}</strong>
              <span className="block mt-1 text-fg-secondary text-[15px] leading-relaxed">{beat.body}</span>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => setRun((current) => current + 1)} className="mt-8 inline-flex items-center gap-2 min-h-11 px-4 border border-border-strong text-[13px] text-fg-primary cursor-pointer hover:bg-bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <RotateCcw size={14} aria-hidden="true" />Replay
        </button>
      </div>
      <div ref={ref} className="grosy-pair" tabIndex={0} role="group" aria-label="Onboarding in English and Arabic">
        {LANGS.map((lang) => <GrosyPhone key={`${lang}-${run}-${isInView}`} lang={lang} shopper="guest" screen="onboarding" />)}
      </div>
    </div>
  );
}
