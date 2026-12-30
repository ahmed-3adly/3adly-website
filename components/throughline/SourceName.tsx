import { getSource } from "./network";
import { SourceIcon } from "./SourceIcon";

interface SourceNameProps {
  id: string;
  side?: "A" | "B";
}

export function SourceName({ id, side }: SourceNameProps) {
  const { name, category, currency } = getSource(id);
  return (
    <span className="tl-source-name">
      <SourceIcon category={category} />
      <span>{side && <small>Source {side}</small>}{name}{currency !== "USD" && <em>{currency}</em>}</span>
    </span>
  );
}
