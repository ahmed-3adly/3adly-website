import { getSource, type Reconciliation } from "./network";
import { SourceIcon } from "./SourceIcon";

export function PairName({ a, b }: Pick<Reconciliation, "a" | "b">) {
  const [first, second] = [getSource(a), getSource(b)];
  return (
    <span className="tl-pair">
      <span aria-hidden="true"><SourceIcon category={first.category} /><SourceIcon category={second.category} /></span>
      {first.name} : {second.name}
    </span>
  );
}
