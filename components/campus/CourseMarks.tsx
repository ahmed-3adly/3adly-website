import { useState } from "react";

import { Chips } from "./Chips";
import { type Coursework, getDoneWeight, getNeeded, getScore, GOALS } from "./coursework";

const MOST_SCORE = 100;

export function CourseMarks({ work: { marks } }: { work: Coursework }) {
  const [goalName, setGoalName] = useState(GOALS[0].name);
  const goal = GOALS.find(({ name }) => name === goalName) ?? GOALS[0];
  const needed = getNeeded(marks, goal.from);
  const left = marks.filter(({ score }) => score === undefined).map(({ name }) => name);
  return (
    <>
      <section className="cp-score"><p>So far</p><strong>{getScore(marks)}<small>of 100</small></strong><p>{getDoneWeight(marks)}% of the course is marked</p></section>
      <ul className="cp-marks">
        {marks.map(({ name, weight, score, average }) => (
          <li key={name}><p><strong>{name}</strong><small>{weight}% of the mark</small></p><b>{score ?? "Not yet"}</b>{score !== undefined && average !== undefined && <><i aria-hidden="true"><span style={{ width: `${score}%` }} /><em style={{ insetInlineStart: `${average}%` }} /></i><small>Class average {average}</small></>}</li>
        ))}
      </ul>
      <h4 className="cp-title">What do I need?</h4>
      <Chips label="Mark I want" options={GOALS.map(({ name }) => name)} value={goalName} onPick={setGoalName} />
      <p className="cp-need" role="status">{needed > MOST_SCORE ? `${goal.name} is out of reach now. Try the next one.` : <><strong>{Math.max(0, needed)}</strong><span>in {left.join(" and ").toLowerCase()}, to end with {goal.name}</span></>}</p>
    </>
  );
}
