import { getName, getOpenCount, type Reconciliation } from "./network";

interface PairSelectProps {
  pairs: Reconciliation[];
  value?: string;
  allLabel?: string;
  onChange: (id?: string) => void;
}

export function PairSelect({ pairs, value, allLabel, onChange }: PairSelectProps) {
  return (
    <label className="tl-field" data-inline="true">
      Reconciliation
      <select value={value ?? ""} onChange={({ target }) => onChange(target.value || undefined)}>
        {allLabel && <option value="">{allLabel}</option>}
        {pairs.map((pair) => <option key={pair.id} value={pair.id}>{getName(pair)}{getOpenCount(pair) > 0 && `, ${getOpenCount(pair)} open`}</option>)}
      </select>
    </label>
  );
}
