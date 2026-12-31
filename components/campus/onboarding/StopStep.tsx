import { useState } from "react";

import { getBuses, getStop, STOPS, TODAY_NAME } from "../buses";
import { CLASSES } from "../campusLife";
import { toClock } from "../format";
import type { Campus } from "../useCampus";
import { Question } from "./Question";

export function StopStep({ campus, onNext }: { campus: Campus; onNext: () => void }) {
  const [stopId, setStopId] = useState(campus.homeStopId ?? STOPS[0].id);
  const bus = getBuses(stopId, false, TODAY_NAME).find(({ time, seats }) => time > campus.now && seats > 0);
  const arrival = bus && bus.time + getStop(stopId).ride;
  const lesson = arrival && CLASSES.find(({ start }) => start >= arrival);
  function handlePick(id: string | null) {
    campus.setHomeStopId(id);
    onNext();
  }
  return (
    <Question title="Where do you get on the bus?" action="Next" onNext={() => handlePick(stopId)} other={{ name: "I do not take the bus", onPick: () => handlePick(null) }}
      result={bus && arrival && <p className="cp-first-bus"><strong>{toClock(bus.time)}</strong><span>On campus at {toClock(arrival)}{lesson && <>, before {lesson.name} at {toClock(lesson.start)}</>}</span></p>}>
      <ul className="cp-answers" data-size="small">{STOPS.map(({ id, name, area }) => <li key={id}><button type="button" aria-pressed={id === stopId} onClick={() => setStopId(id)}><strong>{name}</strong><small>{area}</small></button></li>)}</ul>
    </Question>
  );
}
