import { MessageSwitches } from "../MessageSwitches";
import type { Campus } from "../useCampus";
import { MESSAGES } from "./content";
import { Question } from "./Question";

export function UpdatesStep({ campus, onNext }: { campus: Campus; onNext: () => void }) {
  function handleNone() {
    campus.setQuiet(MESSAGES.map(({ service }) => service));
    onNext();
  }
  return (
    <Question title="What may we tell you?" action="Open my day" onNext={onNext} other={{ name: "Nothing for now", onPick: handleNone }}>
      <p className="cp-lede">Only about things you booked, saved or have to hand in. Never ads.</p>
      <MessageSwitches campus={campus} />
    </Question>
  );
}
