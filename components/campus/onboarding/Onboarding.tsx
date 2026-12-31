import { type ComponentType, useEffect, useRef, useState } from "react";
import { ChevronLeft } from "lucide-react";

import type { Campus } from "../useCampus";
import { QUESTIONS, type SetupStep } from "./content";
import { GroupStep } from "./GroupStep";
import { PinsStep } from "./PinsStep";
import { StopStep } from "./StopStep";
import { UpdatesStep } from "./UpdatesStep";
import { Welcome } from "./Welcome";

const STEPS: Record<Exclude<SetupStep, "welcome">, ComponentType<{ campus: Campus; onNext: () => void }>> = { group: GroupStep, stop: StopStep, pins: PinsStep, updates: UpdatesStep };

interface OnboardingProps {
  campus: Campus;
  firstStep: SetupStep;
  onDone: () => void;
}

export function Onboarding({ campus, firstStep, onDone }: OnboardingProps) {
  const [step, setStep] = useState(firstStep);
  const [hasMoved, setHasMoved] = useState(false);
  const layer = useRef<HTMLDivElement>(null);
  const position = QUESTIONS.indexOf(step);

  // A screen reader hears the new question. Not on the first screen: that would pull the page to the phone.
  useEffect(() => {
    if (hasMoved) layer.current?.querySelector("h3")?.focus({ preventScroll: true });
  }, [step, hasMoved]);

  function handleGo(next?: SetupStep) {
    if (!next) return onDone();
    setHasMoved(true);
    setStep(next);
  }

  if (step === "welcome") return <div className="cp-setup" ref={layer}><Welcome isPlaying={!hasMoved} onStart={() => handleGo(QUESTIONS[0])} onSkip={onDone} /></div>;
  const Step = STEPS[step];
  return (
    <div className="cp-setup" ref={layer}>
      <header className="cp-setup-bar">
        <button type="button" className="cp-round" aria-label="Back" onClick={() => handleGo(QUESTIONS[position - 1] ?? "welcome")}><ChevronLeft size={21} aria-hidden="true" /></button>
        <ol aria-label={`Question ${position + 1} of ${QUESTIONS.length}`}>{QUESTIONS.map((id, index) => <li key={id} data-on={index <= position || undefined} />)}</ol>
        <button type="button" className="cp-link" onClick={onDone}>Skip</button>
      </header>
      <Step key={step} campus={campus} onNext={() => handleGo(QUESTIONS[position + 1])} />
    </div>
  );
}
