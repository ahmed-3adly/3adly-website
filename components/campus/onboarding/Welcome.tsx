import { CampusMark } from "../CampusMark";
import { ServiceRing } from "../ServiceRing";

interface WelcomeProps {
  /** Only the first time: coming back to this screen must not play it again. */
  isPlaying: boolean;
  onStart: () => void;
  onSkip: () => void;
}

export function Welcome({ isPlaying, onStart, onSkip }: WelcomeProps) {
  return (
    <div className="cp-welcome" data-play={isPlaying || undefined}>
      <p className="cp-welcome-name"><CampusMark size={26} />Campus</p>
      <ServiceRing />
      <h3 tabIndex={-1}>Your whole campus day, in one app</h3>
      <div><button type="button" className="cp-button" onClick={onStart}>Set it up</button><button type="button" className="cp-link" onClick={onSkip}>Skip, open the app</button></div>
    </div>
  );
}
