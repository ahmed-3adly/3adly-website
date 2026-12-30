"use client";

import { useState } from "react";

import { MONTHS } from "./data";

const CHART_HEIGHT = 120;
const PEAK = Math.max(...MONTHS.map((month) => month.in));

export function LedgerChart() {
  const [selected, setSelected] = useState(MONTHS[MONTHS.length - 1]);
  return (
    <section>
      <div className="tl-chart-head">
        <h4>Ledger, thousands of dollars</h4>
        <p aria-live="polite">{selected.month}<span data-side="in">In <b>{selected.in}</b></span><span data-side="out">Out <b>{selected.out}</b></span></p>
      </div>
      <div className="tl-chart">
        {MONTHS.map((month) => (
          <button key={month.month} type="button" aria-pressed={month === selected} aria-label={`${month.month}: ${month.in} in, ${month.out} out`} onClick={() => setSelected(month)} onMouseEnter={() => setSelected(month)}>
            <span className="tl-bars" style={{ height: CHART_HEIGHT }}>
              <i style={{ height: (month.in / PEAK) * CHART_HEIGHT }} />
              <i data-side="out" style={{ height: (month.out / PEAK) * CHART_HEIGHT }} />
            </span>
            {month.month}
          </button>
        ))}
      </div>
    </section>
  );
}
