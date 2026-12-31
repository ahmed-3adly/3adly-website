/** A campus from above: buildings around an open court, with one gate. */
export function CampusMark({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M7 1h10a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-1.5v-6.5H16a.5.5 0 0 0 .5-.5V8a.5.5 0 0 0-.5-.5H8a.5.5 0 0 0-.5.5v8a.5.5 0 0 0 .5.5h1V23H7a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6Z" />
    </svg>
  );
}
