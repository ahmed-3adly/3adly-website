import { Search } from "lucide-react";

interface SearchBoxProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const ICON_SIZE = 17;

export function SearchBox({ label, value, onChange }: SearchBoxProps) {
  return <label className="ro-search"><Search size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" /><input type="search" aria-label={label} placeholder="Search" value={value} onChange={(event) => onChange(event.target.value)} /></label>;
}
