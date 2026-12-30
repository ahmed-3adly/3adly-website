import { Frame } from "../Frame";
import { LineName } from "../LineName";
import { LINES } from "../lines";
import { StatusMark } from "../StatusMark";
import { ThroughlineLogo } from "../ThroughlineLogo";

const STATUSES = ["matched", "review", "partial", "exception", "unreconciled"] as const;

export function BrandBoard() {
  return (
    <>
      <div className="tl-brand-sign"><ThroughlineLogo /><p>The mark is a “t” drawn as a route. One line goes straight through, another joins it at a stop.</p></div>
      <Frame label="Brand rules">
        <div className="tl-brand-rules">
          <div><h3>One colour per route</h3><ul>{LINES.map(({ id, name }) => <li key={id}><LineName line={id}>{name}</LineName></li>)}</ul><p>A route keeps its colour on the map, in tables and in a match. The four colours stay distinct for colour-blind readers.</p></div>
          <div><h3>Status is a stop</h3><ul>{STATUSES.map((status) => <li key={status}><StatusMark status={status} /></li>)}</ul><p>Shape and word carry the meaning. A status is never a button.</p></div>
          <div><h3>Amounts line up</h3><b>12,610.00</b><b>390.00</b><b>7,200.00</b><p>Barlow comes from road signs. It stays clear at small sizes, and every digit has the same width.</p></div>
        </div>
      </Frame>
    </>
  );
}
