interface FilterProps {
  label: string;
  /** The first name means "no filter". */
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export function Filter({ label, options, value, onChange }: FilterProps) {
  return <label data-on={value !== options[0]}>{label}<select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((name) => <option key={name}>{name}</option>)}</select></label>;
}
