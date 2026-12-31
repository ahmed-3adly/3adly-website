import { useState } from "react";

import { PinRow } from "../PinRow";
import type { Campus } from "../useCampus";
import { GROUPS } from "./content";
import { Question } from "./Question";

const USUAL_GROUP = GROUPS[1];

export function GroupStep({ campus, onNext }: { campus: Campus; onNext: () => void }) {
  const [group, setGroup] = useState(USUAL_GROUP);
  function handleNext() {
    campus.setPins(group.pins);
    onNext();
  }
  return (
    <Question title="Who are you on campus?" action="Next" onNext={handleNext} result={<><p>Your first page starts with</p><PinRow pins={group.pins} /></>}>
      <ul className="cp-answers">{GROUPS.map((item) => <li key={item.id}><button type="button" aria-pressed={item === group} onClick={() => setGroup(item)}><strong>{item.name}</strong><small>{item.detail}</small></button></li>)}</ul>
    </Question>
  );
}
