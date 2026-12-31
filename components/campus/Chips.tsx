import type { CSSProperties } from "react";

interface ChipsProps<T extends string> {
  label: string;
  options: readonly T[];
  value: NoInfer<T>;
  onPick: (value: NoInfer<T>) => void;
  /** Equal columns, for a choice that would leave one option alone on the last line. */
  columns?: 1 | 2 | 3 | 5;
}

/** One choice from a few. The same part filters lists and picks days, times and amounts. */
export function Chips<T extends string>({ label, options, value, onPick, columns }: ChipsProps<T>) {
  return (
    <div className="cp-chips" data-columns={columns} style={{ "--cp-columns": columns } as CSSProperties} role="group" aria-label={label}>
      {options.map((option) => <button key={option} type="button" aria-pressed={option === value} onClick={() => onPick(option)}>{option}</button>)}
    </div>
  );
}
