import { LOGO_DOTS, LOGO_LETTERS, LOGO_VIEW_BOX } from "./logoPaths";

/** "adly" and "عدلي" share one line: the y meets the ya. It is the same drawing in both languages. */
export function AdlyLogo() {
  return (
    <svg viewBox={LOGO_VIEW_BOX} aria-hidden="true">
      <path fill="currentColor" d={LOGO_LETTERS} />
      <path className="hm-logo-dots" d={LOGO_DOTS} />
    </svg>
  );
}
