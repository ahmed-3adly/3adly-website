import { OnboardingFilm } from "../OnboardingFilm";
import type { GrosyState } from "../useGrosy";

export function OnboardingScreen({ grosy, isStill }: { grosy: GrosyState; isStill: boolean }) {
  const { copy, lang, goTo, signIn } = grosy;
  return (
    <div className="g-onboarding">
      <OnboardingFilm lang={lang} isStill={isStill} />
      <div className="g-onboarding-actions">
        <button type="button" className="g-button g-button-lemon" onClick={() => goTo("home")}>{copy.start}</button>
        <p>
          {copy.noAccount}
          <button type="button" onClick={() => { signIn(); goTo("home"); }}>{copy.signIn}</button>
        </p>
      </div>
    </div>
  );
}
