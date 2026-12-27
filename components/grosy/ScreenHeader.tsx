import { ChevronLeft } from "lucide-react";

interface ScreenHeaderProps {
  title: string;
  backLabel: string;
  onBack: () => void;
}

export function ScreenHeader({ title, backLabel, onBack }: ScreenHeaderProps) {
  return (
    <header className="g-header">
      <button type="button" className="g-icon-button" onClick={onBack} aria-label={backLabel}>
        <ChevronLeft size={22} className="g-flip" aria-hidden="true" />
      </button>
      <strong>{title}</strong>
    </header>
  );
}
