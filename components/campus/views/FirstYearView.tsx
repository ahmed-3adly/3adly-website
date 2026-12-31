import { useState } from "react";

import { CheckList } from "../CheckList";
import { FIRST_STEPS } from "../campusLife";
import type { Campus } from "../useCampus";

export function FirstYearView({ campus }: { campus: Campus }) {
  const [done, setDone] = useState(["photo", "stop"]);
  const next = FIRST_STEPS.find(({ id }) => !done.includes(id));
  return (
    <>
      <p className="cp-lede">{next ? `${done.length} of ${FIRST_STEPS.length} first steps done.` : "All done. Welcome to campus."}</p>
      <progress className="cp-progress" max={FIRST_STEPS.length} value={done.length} aria-label="First steps done" />
      {next && <button type="button" className="cp-button" onClick={() => campus.open(next.place.view, next.place.id)}>{next.action}</button>}
      <CheckList items={FIRST_STEPS.map(({ id, name, detail }) => ({ id, name, detail }))} done={done} onChange={setDone} />
    </>
  );
}
