import { HUES } from "./hues";

const FULL_HEIGHT = 30;
const MARKS: Record<number, string> = { 70: "Amber", 140: "Green" };

export function HueBars() {
  return (
    <div className="cp-hues">
      <h3>36 hues were tested before one was chosen</h3>
      <ul className="cp-hue-bars" role="img" aria-label="Bar chart of 36 hues. Green reaches 27.3 and amber 27.0, the two highest.">
        {HUES.map(({ hue, color, distance }) => <li key={hue} style={{ background: color, "--part": distance / FULL_HEIGHT } as React.CSSProperties}>{MARKS[hue] && <span>{MARKS[hue]}<br />{distance.toFixed(1)}</span>}</li>)}
      </ul>
      <p>A bar shows how far a hue stays from the red, the blue and the page, for the eye that sees the least difference. Every shade here also keeps text at 7:1. Green came first by a little, but people already read green as done. Amber came second, and it is the opposite of blue on the color wheel, so it stands out most next to it. The final amber is a little lighter, to bring its text to 8.4:1.</p>
    </div>
  );
}
