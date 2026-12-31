import { CODE_TIMES } from "./content";

const ROWS = [
  { name: "First version", at: CODE_TIMES.before, text: `The code comes at ${CODE_TIMES.before} seconds` },
  { name: "New version", at: CODE_TIMES.after, text: `The code comes at ${CODE_TIMES.after} seconds` },
];
const toShare = (seconds: number) => ({ "--at": seconds / CODE_TIMES.film }) as React.CSSProperties;

/** Two films on one ruler: when the code appears, and when the average viewer has already left. */
export function CodeTimes() {
  return (
    <figure className="vf-times">
      <p className="vf-left" style={toShare(CODE_TIMES.watched)}>The average viewer left here, at {CODE_TIMES.watched} seconds</p>
      {ROWS.map(({ name, at, text }) => (
        <div key={name}>
          <h4>{name}</h4>
          <div className="vf-bar">
            <span className="vf-seen" style={toShare(CODE_TIMES.watched)} />
            <span className="vf-code" style={toShare(at)} />
          </div>
          <p>{text}</p>
        </div>
      ))}
      <div className="vf-ruler" aria-hidden="true"><span>0</span><span>10</span><span>20</span><span>30 seconds</span></div>
      <figcaption>TikTok, 81 views of the first version. A very small number, and still clear enough to act on. The new versions are booked for 4 January 2027, so there is no result to show yet.</figcaption>
    </figure>
  );
}
