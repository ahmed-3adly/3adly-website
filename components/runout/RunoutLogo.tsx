const RATIO = 246 / 70;
const RECORD = "M138-5a25 25 0 1 1 0 50 25 25 0 0 1 0-50Zm0 19.500a5.500 5.500 0 1 0 0 11 5.500 5.500 0 0 0 0-11Z";

interface RunoutLogoProps {
  height?: number;
  /** Only the record, for narrow places. */
  isShort?: boolean;
}

/** The name is the logo: round letters from one pen, and the "o" is the record. */
export function RunoutLogo({ height = 26, isShort }: RunoutLogoProps) {
  if (isShort) return <svg className="ro-logo" viewBox="113 -5 50 50" width={height} height={height} role="img" aria-label="Runout"><path fillRule="evenodd" d={RECORD} /></svg>;
  return (
    <svg className="ro-logo" viewBox="-6 -22 246 70" width={height * RATIO} height={height} role="img" aria-label="Runout">
      <path className="ro-logo-pen" d="M0 40V14A14 14 0 0 1 14 0M30 0V26A14 14 0 0 0 58 26V0M76 40V14A14 14 0 0 1 104 14V40M172 0V26A14 14 0 0 0 200 26V0M218-16V26A14 14 0 0 0 232 40M218 0H232" />
      <path fillRule="evenodd" d={RECORD} />
    </svg>
  );
}
