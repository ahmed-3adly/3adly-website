import { type CSSProperties, useEffect, useState } from "react";
import { Check, ChevronLeft, LocateFixed, Plus } from "lucide-react";

import { type Basket, DELIVERY_FILS, getProduct, getSubtotal } from "../catalog";
import { LogoIntro } from "../LogoIntro";
import { Price } from "../Price";
import { ProductPhoto } from "../ProductPhoto";
import { type GrosyState, toggleItem } from "../useGrosy";
import { WelcomeScene } from "../WelcomeScene";

type Step = "welcome" | "area" | "pick";
const PICKS = ["banana", "almarai-laban", "nescafe-classic", "tomato", "nutella", "lipton", "puck", "bread", "coke", "kelloggs", "strawberry", "indomie"];

interface Beat { at: number; step: Step; focus?: string; picks: string[] }
/** The film plays the real screens: each beat is a state the shopper could reach by tapping. */
const FILM: Beat[] = [
  { at: 0, step: "welcome", picks: [] },
  { at: 5000, step: "welcome", focus: "start", picks: [] },
  { at: 5500, step: "area", picks: [] },
  { at: 7000, step: "area", focus: "locate", picks: [] },
  { at: 7500, step: "pick", picks: [] },
  { at: 8700, step: "pick", focus: "banana", picks: ["banana"] },
  { at: 9400, step: "pick", focus: "nescafe-classic", picks: ["banana", "nescafe-classic"] },
  { at: 10100, step: "pick", focus: "nutella", picks: ["banana", "nescafe-classic", "nutella"] },
  { at: 11200, step: "pick", focus: "done", picks: ["banana", "nescafe-classic", "nutella"] },
];
export const FILM_END = FILM.length - 1;

interface OnboardingScreenProps {
  grosy: GrosyState;
  /** Plays the film on its own instead of waiting for taps. */
  isFilm?: boolean;
  /** Holds the film on one beat, for stills and reduced motion. */
  holdBeat?: number;
}

export function OnboardingScreen({ grosy, isFilm = false, holdBeat }: OnboardingScreenProps) {
  const { copy, lang, fillBasket, goTo, locate, signIn } = grosy;
  const first = FILM[holdBeat ?? 0];
  const [step, setStep] = useState<Step>(first.step);
  const [picks, setPicks] = useState<string[]>(first.picks);
  const [focus, setFocus] = useState<string | undefined>();
  const [hasIntro, setHasIntro] = useState(true);

  useEffect(() => {
    if (!isFilm || holdBeat !== undefined) return;
    const timers = FILM.map((beat) => setTimeout(() => {
      setStep(beat.step);
      setPicks(beat.picks);
      setFocus(beat.focus);
    }, beat.at));
    return () => timers.forEach(clearTimeout);
  }, [isFilm, holdBeat]);

  const basket: Basket = Object.fromEntries(picks.map((id) => [id, 1]));

  if (step === "welcome") {
    return (
      <div className="g-welcome" data-intro={hasIntro}>
        {hasIntro && <div className="g-splash"><LogoIntro name={copy.brand} /></div>}
        <WelcomeScene />
        <div className="g-welcome-panel">
          <h4>{copy.welcomeTitle}</h4>
          <p>{copy.welcomeBody}</p>
          <button type="button" className="g-button g-button-lemon" data-focus={focus === "start"} onClick={() => { setHasIntro(false); setStep("area"); }}>{copy.start}</button>
          <button type="button" className="g-text-button" onClick={() => { signIn(); goTo("home"); }}>{copy.haveAccount}</button>
        </div>
      </div>
    );
  }

  const chooseArea = () => { locate(); setStep("pick"); };
  return (
    <div className="g-setup" key={step}>
      <header>
        <button type="button" className="g-icon-button" aria-label={copy.back} onClick={() => setStep(step === "pick" ? "area" : "welcome")}><ChevronLeft size={22} className="g-flip" aria-hidden="true" /></button>
        <button type="button" className="g-text-button" onClick={() => goTo("home")}>{copy.justBrowse}</button>
      </header>
      {step === "area" ? (
        <>
          <div className="g-setup-title"><h4>{copy.areaTitle}</h4><p>{copy.areaBody}</p></div>
          <div className="g-areas">
            <button type="button" className="g-button" data-focus={focus === "locate"} onClick={chooseArea}><LocateFixed size={19} aria-hidden="true" />{copy.useLocation}</button>
            <ul>{copy.areas.map(({ name, slot }) => <li key={name}><button type="button" onClick={() => { setStep("pick"); }}><strong>{name}</strong><span>{slot}</span></button></li>)}</ul>
          </div>
        </>
      ) : (
        <>
          <div className="g-setup-title"><h4>{copy.pickTitle}</h4><p>{copy.pickBody}</p></div>
          <ul className="g-picks">
            {PICKS.map((id, index) => {
              const product = getProduct(id);
              const isPicked = picks.includes(id);
              return (
                <li key={id} style={{ "--g-order": index } as CSSProperties}>
                  <button type="button" aria-pressed={isPicked} data-focus={focus === id} onClick={() => setPicks(toggleItem(picks, id))}>
                    <ProductPhoto product={product} size={66} />
                    <span>{product.short?.[lang] ?? product.name[lang]}</span>
                    <i aria-hidden="true">{isPicked ? <Check size={14} /> : <Plus size={14} />}</i>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="g-dock">
            <button type="button" className="g-button g-basket-bar" data-focus={focus === "done"} disabled={picks.length === 0} onClick={() => fillBasket(picks)}>
              {picks.length === 0 ? copy.pickEmpty : (
                <>
                  <span className="g-count">{picks.length}</span><span>{copy.pickDone}</span>
                  <span className="g-bar-total"><Price fils={getSubtotal(basket) + DELIVERY_FILS} lang={lang} /><small>{copy.withDelivery}</small></span>
                </>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
