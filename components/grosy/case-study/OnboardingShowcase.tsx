"use client";

import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";

import { GrosyPhone } from "../GrosyPhone";
import type { Lang } from "../catalog";
import { FILM_END } from "../screens/OnboardingScreen";

const LANGS: { value: Lang; name: string }[] = [{ value: "en", name: "English" }, { value: "ar", name: "Arabic" }];
const STEPS = [
  { title: "Open with the logo", body: "The G draws itself, the leaf opens and the name appears. Under two seconds, once, then it gets out of the way." },
  { title: "Show the shop", body: "Groceries burst out of a Grosy bag and familiar brands slide past, above one sentence and two buttons. Shoppers who already have an account leave from here." },
  { title: "Ask where", body: "Stock and delivery times depend on the area, so this is the only question. The answer is reused at checkout." },
  { title: "Pick what you buy", body: "Shoppers tap the things they buy most weeks. The price with delivery builds underneath, and the first basket is ready." },
];
const REJECTED = [
  { title: "Benefit slides", body: "A weekly task doesn’t need a pitch, and slides ask for taps without giving anything back." },
  { title: "Long setup quiz", body: "The app works without a profile, so extra questions would only add delay." },
];

export function OnboardingShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();
  const [run, setRun] = useState(0);
  return (
    <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-start">
      <div>
        <ol className="space-y-6">
          {STEPS.map((step) => (
            <li key={step.title} className="max-w-[42ch]">
              <strong className="block text-fg-primary font-syne text-xl">{step.title}</strong>
              <span className="block mt-1 text-fg-secondary text-[15px] leading-relaxed">{step.body}</span>
            </li>
          ))}
        </ol>
        <h3 className="mt-10 pt-6 border-t border-border-hairline text-fg-secondary text-[13px]">Considered and left out</h3>
        <dl className="mt-3 space-y-3 max-w-[42ch] text-[15px] leading-relaxed">
          {REJECTED.map(({ title, body }) => <div key={title}><dt className="text-fg-primary">{title}</dt><dd className="text-fg-secondary">{body}</dd></div>)}
        </dl>
        <button type="button" onClick={() => setRun((current) => current + 1)} className="mt-8 inline-flex items-center gap-2 min-h-11 px-4 border border-border-strong text-[13px] text-fg-primary cursor-pointer hover:bg-bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <RotateCcw size={14} aria-hidden="true" />Play again
        </button>
      </div>
      <div ref={ref} className="grosy-pair" tabIndex={0} role="group" aria-label="Onboarding in English and Arabic">
        {LANGS.map(({ value, name }) => (
          <GrosyPhone key={`${value}-${run}-${isInView}-${shouldReduceMotion}`} lang={value} shopper="guest" screen="onboarding" stillLabel={`Grosy onboarding playing in ${name}`} isFilm={isInView} holdBeat={shouldReduceMotion ? FILM_END : undefined} />
        ))}
      </div>
    </div>
  );
}
