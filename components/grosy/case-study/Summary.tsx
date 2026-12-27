import { ArrowDown } from "lucide-react";

import { COMPLAINTS, CRITICAL_TOTAL } from "./content";

const [SUPPORT, LATE] = COMPLAINTS;

export function Summary() {
  return (
    <dl className="grid md:grid-cols-3 gap-10 md:gap-12">
      <Point term="Problem" title="Shoppers find out too late">
        In {CRITICAL_TOTAL} critical reviews, {toPercent(SUPPORT.count)} were about support that didn’t help and {toPercent(LATE.count)} about late or changed deliveries.
      </Point>
      <Point term="Solution" title="Show it before they pay">
        Stock, the full price, delivery time and nutrition are clear up front, in an app designed in Arabic and English together.
      </Point>
      <Point term="Proof" title="9 taps for a guest, 3 to reorder">
        Counted in the working prototype, from opening the app to placing the order.
        <a href="#prototype" className="mt-3 flex w-fit items-center gap-2 min-h-11 text-fg-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Try it yourself<ArrowDown size={16} aria-hidden="true" /></a>
      </Point>
    </dl>
  );
}

function Point({ term, title, children }: { term: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-fg-secondary">{term}</dt>
      <dd className="mt-2">
        <p className="text-fg-primary font-syne font-bold text-2xl leading-snug text-balance">{title}</p>
        <div className="mt-3 text-fg-secondary text-copy leading-[1.6] text-pretty">{children}</div>
      </dd>
    </div>
  );
}

function toPercent(count: number): string {
  return `${Math.round((count / CRITICAL_TOTAL) * 100)}%`;
}
