import { CampusMark } from "./CampusMark";
import { ServiceRing } from "./ServiceRing";

const MARK_SIZE = 240;

/** Opening animation: twelve services meet around a court, become the logo, and the court opens into the app. */
export function CampusIntro({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="cp-intro" aria-hidden="true" onClick={onSkip}>
      <div className="cp-intro-logo"><ServiceRing /><CampusMark size={MARK_SIZE} /></div>
      <p><span>Campus</span></p>
    </div>
  );
}
