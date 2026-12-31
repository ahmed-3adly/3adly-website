"use client";

import { useState } from "react";

const PAIRS = [
  { id: "lines", first: "rgb(0 0 0 / 0.23)", second: "rgb(0 0 0 / 0.26)", names: "One was 23% black and one was 26%.", now: "#e8e2e4", result: "Runout has one line color." },
  { id: "light", first: "#e8e8e8", second: "#dfe3e8", names: "Two gray families did the same job.", now: "#f6f3f4", result: "Runout has one gray for every background." },
  { id: "middle", first: "#d2d2d2", second: "#c4cdd5", names: "The second gray is a little blue, so tables looked dirty.", now: "#665b60", result: "Runout has one gray for quiet words, dark enough to read." },
] as const;

/** Lets a reader feel the old problem, then see what replaced it. */
export function ColorQuiz() {
  const [index, setIndex] = useState(0);
  const [isShown, setIsShown] = useState(false);
  const { first, second, names, now, result } = PAIRS[index];
  const handleNext = () => { setIndex((index + 1) % PAIRS.length); setIsShown(false); };

  return (
    <div className="ro ro-quiz">
      <div className="ro-swatches" data-shown={isShown}><span style={{ background: isShown ? now : first }} /><span style={{ background: isShown ? now : second }} /></div>
      <div className="ro-quiz-text" aria-live="polite">
        <h3>Same color, or two?</h3>
        {isShown
          ? <><p>They were two. {names}</p><p><strong>{result}</strong></p><button type="button" className="ro-button" onClick={handleNext}>Next pair</button></>
          : <><p>The old library had both.</p><button type="button" className="ro-button" data-quiet onClick={() => setIsShown(true)}>Same color</button><button type="button" className="ro-button" data-quiet onClick={() => setIsShown(true)}>Two colors</button></>}
      </div>
    </div>
  );
}
