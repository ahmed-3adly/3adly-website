import { ArrowRight } from "lucide-react";

import { formatCount, formatMoney } from "./money";
import { getOpenCount, getSource, RECONCILIATIONS, type Source } from "./network";
import { SourceName } from "./SourceName";
import { StatusMark } from "./StatusMark";
import type { ViewProps } from "./views/types";

interface SourceDetailProps extends Pick<ViewProps, "onNavigate"> {
  source: Source;
}

/** Where a source comes from, where it posts to, and what it is compared with. */
export function SourceDetail({ source, onNavigate }: SourceDetailProps) {
  const { id, category, connection, frequency, sync, currency, rows, reportedCents, account, status } = source;
  const pairs = RECONCILIATIONS.filter(({ a, b }) => a === id || b === id);
  const facts = Object.entries({
    Category: category,
    Connection: connection,
    "Syncs": frequency,
    "Last sync": sync,
    Currency: currency,
    Transactions: formatCount(rows),
    "Value this week": formatMoney(reportedCents),
  });

  return (
    <div className="tl-source" aria-live="polite">
      <header><h4><SourceIconName source={source} /></h4><StatusMark status={status} /></header>
      <dl className="tl-details">
        {facts.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
        {getPostings(source).map(({ amount, to }) => <div key={amount}><dt>{amount} posts to</dt><dd>{to}</dd></div>)}
      </dl>
      <h5>{pairs.length > 0 ? "Compared with" : `Not compared yet. ${account} still gets its transactions.`}</h5>
      <ul className="tl-links">
        {pairs.map((pair) => {
          const openCount = getOpenCount(pair);
          return (
            <li key={pair.id}><button type="button" onClick={() => onNavigate?.("run", pair.id)}>
              <SourceName id={pair.a === id ? pair.b : pair.a} /><span>{openCount > 0 ? `${openCount} open` : "All matched"}</span><ArrowRight size={16} aria-hidden="true" />
            </button></li>
          );
        })}
      </ul>
    </div>
  );
}

function SourceIconName({ source: { id, name } }: { source: Source }) {
  return getSource(id).id === id ? <SourceName id={id} /> : name;
}

/** A bank line is one amount. A provider line splits into three. */
function getPostings({ category, account, name }: Source) {
  if (category !== "Payment provider") return [{ amount: "Amount", to: account }];
  return [{ amount: "Net amount", to: account }, { amount: "Fee", to: name === "Mobile wallet" ? "Wallet fees" : "Card fees" }, { amount: "Gross amount", to: "Sales, by channel" }];
}
