"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";

import type { Lang } from "../catalog";
import { GrosyPhone } from "../GrosyPhone";
import type { Shopper } from "../useGrosy";
import { SegmentedControl } from "./SegmentedControl";

const PATHS: Record<Shopper, { taps: number; steps: string[] }> = {
  guest: { taps: 9, steps: ["Start shopping", "Use my location", "Pick three products", "See my basket", "Checkout", "Tap the number field and type 8 digits", "Place order"] },
  member: { taps: 3, steps: ["Order the usual", "Checkout", "Place order"] },
};

export function PrototypeLab() {
  const [lang, setLang] = useState<Lang>("en");
  const [shopper, setShopper] = useState<Shopper>("guest");
  const [run, setRun] = useState(0);
  const [taps, setTaps] = useState(0);
  const [finalTaps, setFinalTaps] = useState<number | null>(null);
  const path = PATHS[shopper];

  function restart() {
    setTaps(0);
    setFinalTaps(null);
    setRun((current) => current + 1);
  }

  return (
    <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-20 items-start">
      <div>
        <div className="flex flex-wrap gap-4 mb-10">
          <SegmentedControl<Shopper> label="Shopper" value={shopper} onChange={(value) => { setShopper(value); restart(); }} options={[{ value: "guest", label: "New guest" }, { value: "member", label: "Returning" }]} />
          <SegmentedControl<Lang> label="Language" value={lang} onChange={(value) => { setLang(value); restart(); }} options={[{ value: "en", label: "English" }, { value: "ar", label: "العربية" }]} />
        </div>
        <p className="text-fg-primary font-syne font-bold text-2xl leading-snug text-balance">
          Shortest path: {path.taps} taps
        </p>
        <ol className="mt-5 border-t border-border-hairline">
          {path.steps.map((step, index) => (
            <li key={step} className="flex gap-4 py-3 border-b border-border-hairline text-fg-secondary text-[15px]">
              <span className="text-fg-muted tabular-nums">{index + 1}</span>{step}
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap items-center justify-between gap-4 mt-8">
          <p role="status" className="text-fg-primary text-[15px] tabular-nums" data-testid="tap-count">
            {finalTaps === null ? `Your taps: ${taps}` : `Order placed in ${finalTaps} taps`}
          </p>
          <button type="button" onClick={restart} className="inline-flex items-center gap-2 min-h-11 px-4 border border-border-strong text-[13px] text-fg-primary cursor-pointer hover:bg-bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <RotateCcw size={14} aria-hidden="true" />Start again
          </button>
        </div>
        <p className="mt-6 text-fg-secondary text-[13px] leading-relaxed max-w-[56ch]">
          Tap counts come from this prototype, not from a study with shoppers. The products are real, but prices, stock and addresses are sample data, and nothing you type leaves the page.
        </p>
      </div>
      <div className="flex justify-center" data-testid="prototype">
        <GrosyPhone
          key={`${lang}-${shopper}-${run}`}
          lang={lang}
          shopper={shopper}
          screen={shopper === "guest" ? "onboarding" : "home"}
          onTap={() => setTaps((current) => current + 1)}
          onOrderPlaced={() => setTaps((current) => { setFinalTaps(current); return current; })}
        />
      </div>
    </div>
  );
}
