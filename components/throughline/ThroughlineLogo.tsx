interface ThroughlineMarkProps {
  size?: number;
}

const LINE_WIDTH = 4.5;

/** A "t" drawn as a route: one line passes straight through, another joins it at a stop. */
export function ThroughlineMark({ size = 28 }: ThroughlineMarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={LINE_WIDTH} strokeLinecap="round" aria-hidden="true">
      <path d="M3 11.5h26M12 3v16.5a7 7 0 0 0 7 7h7" />
      <circle cx="12" cy="11.5" r="4.25" fill="var(--tl-mark-stop, #ffc917)" strokeWidth="2.75" />
    </svg>
  );
}

export function ThroughlineLogo() {
  return <span className="tl-logo"><ThroughlineMark />Throughline</span>;
}
