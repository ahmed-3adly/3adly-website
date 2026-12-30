import { Fragment } from "react";

import { SessionCard } from "../SessionCard";
import { toLength } from "../sessions";
import type { Summit } from "../useSummit";

/** Shows the free time between two sessions, or that they overlap. */
export function AgendaList({ summit }: { summit: Summit }) {
  const { mine } = summit;
  return (
    <div className="ru-list">
      {mine.map((session, index) => {
        const previous = mine[index - 1];
        const gap = previous && session.start - previous.end;
        return (
          <Fragment key={session.id}>
            {previous && <p className="ru-gap" data-clash={gap < 0}>{gap < 0 ? "These two overlap" : `${toLength(gap) || "No"} ${gap ? "free" : "break"}`}</p>}
            <SessionCard session={session} summit={summit} />
          </Fragment>
        );
      })}
    </div>
  );
}
