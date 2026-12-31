import { PinRow } from "../PinRow";
import { SERVICES } from "../services";
import type { Campus } from "../useCampus";
import { MOST_PINS } from "./content";
import { Question } from "./Question";

const CHOICES = SERVICES.filter(({ id }) => id !== "pins" && id !== "wallet");

export function PinsStep({ campus, onNext }: { campus: Campus; onNext: () => void }) {
  const { pins } = campus;
  const isFull = pins.length >= MOST_PINS;
  return (
    <Question title="What do you use most?" action="Next" onNext={onNext} result={<><p>{isFull ? "Your first page is full. Remove one to change it" : `Room for ${MOST_PINS - pins.length} more`}</p><PinRow pins={pins} /></>}>
      <ul className="cp-answers" data-size="pair">{CHOICES.map(({ id, name, icon: Icon }) => <li key={id}><button type="button" aria-pressed={pins.includes(id)} disabled={isFull && !pins.includes(id)} onClick={() => campus.togglePin(id)}><Icon size={20} aria-hidden="true" /><strong>{name}</strong></button></li>)}</ul>
    </Question>
  );
}
