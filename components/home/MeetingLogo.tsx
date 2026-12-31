import { LOGO_DOTS, LOGO_LETTERS, LOGO_VIEW_BOX } from "./logoPaths";

/** Where the tail of the Latin y touches the tail of the Arabic ya. */
const MEETING_X = 480;
const SIDE = { y: -260, height: 480, width: 560 };

/** The big closing logo: the two names come from their own sides and join while the page scrolls. */
export function MeetingLogo() {
  return (
    <svg viewBox={LOGO_VIEW_BOX} className="hm-signature" aria-hidden="true">
      <clipPath id="hm-latin"><rect {...SIDE} x={MEETING_X - SIDE.width} /></clipPath>
      <clipPath id="hm-arabic"><rect {...SIDE} x={MEETING_X} /></clipPath>
      <g className="hm-from-left"><path clipPath="url(#hm-latin)" fill="currentColor" d={LOGO_LETTERS} /></g>
      <g className="hm-from-right"><path clipPath="url(#hm-arabic)" fill="currentColor" d={LOGO_LETTERS} /></g>
      <path className="hm-logo-dots" d={LOGO_DOTS} />
    </svg>
  );
}
