import { SOURCES } from "./network";
import { SourceIcon } from "./SourceIcon";

interface SourcePickerProps {
  side: "A" | "B";
  value?: string;
  /** The source on the other side cannot be compared with itself. */
  takenId?: string;
  onChange: (id: string) => void;
}

export function SourcePicker({ side, value, takenId, onChange }: SourcePickerProps) {
  return (
    <fieldset className="tl-picker">
      <legend>Source {side}</legend>
      <div>
        {SOURCES.map(({ id, name, category, currency }) => (
          <label key={id} data-taken={id === takenId}>
            <input type="radio" name={`source-${side}`} checked={id === value} disabled={id === takenId} onChange={() => onChange(id)} />
            <SourceIcon category={category} />
            <span>{name}<small>{category}{currency !== "USD" && `, ${currency}`}</small></span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
