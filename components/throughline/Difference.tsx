import { formatMoney } from "./money";
import { getOtherSideCents, getSource, type Reconciliation } from "./network";
import { SourceName } from "./SourceName";

/** Two sources rarely agree. This names every part of the difference. */
export function Difference({ reconciliation }: { reconciliation: Reconciliation }) {
  const { a, b, saysCents, feeCents, onTheWayCents, currencyCents, unexplainedCents } = reconciliation;
  const parts = [
    { label: "Fees", detail: `Kept by ${getSource(a).name.toLowerCase()}`, cents: feeCents },
    { label: "On the way", detail: getSource(a).category === "ERP" ? "Not paid yet" : "Not arrived yet", cents: onTheWayCents },
    { label: "Exchange rate", detail: "EUR to USD", cents: currencyCents },
  ].filter(({ cents }) => cents > 0);
  const hasGap = unexplainedCents > 0;

  return (
    <div className="tl-diff" aria-live="polite">
      <div className="tl-diff-side"><SourceName id={a} side="A" /><b>{formatMoney(saysCents)}</b></div>
      <dl>
        {parts.map(({ label, detail, cents }) => <div key={label}><dt>{label}<small>{detail}</small></dt><dd>{formatMoney(-cents)}</dd></div>)}
        <div data-gap={hasGap}><dt>{hasGap ? "Not explained" : "Everything is explained"}{hasGap && <small>Needs a person</small>}</dt><dd>{formatMoney(-unexplainedCents || 0)}</dd></div>
      </dl>
      <div className="tl-diff-side"><SourceName id={b} side="B" /><b>{formatMoney(getOtherSideCents(reconciliation))}</b></div>
    </div>
  );
}
