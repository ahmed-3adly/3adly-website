import type { CSSProperties } from "react";

import { STAGES, toRange, toTime, type StageId } from "./sessions";
import type { Summit } from "./useSummit";

const LANES: StageId[] = ["capital", "creative", "tech"];
const HOUR = 60;
/** The shortest session is 25 minutes and still needs a 44 px target. */
const PX_PER_MINUTE = 1.8;

/** Three stages side by side, so two sessions at the same time are seen at once. */
export function Timeline({ summit }: { summit: Summit }) {
  const sessions = summit.matches.filter(({ stage }) => LANES.includes(stage));
  if (sessions.length === 0) return <p className="ru-lanes-note">No stage sessions match. Speakers’ circles are in the list.</p>;

  const firstHour = Math.floor(Math.min(...sessions.map(({ start }) => start)) / HOUR);
  const lastHour = Math.ceil(Math.max(...sessions.map(({ end }) => end)) / HOUR);
  const hours = Array.from({ length: lastHour - firstHour }, (_, index) => (firstHour + index) * HOUR);
  const toPx = (minutes: number) => (minutes - firstHour * HOUR) * PX_PER_MINUTE;

  return (
    <div className="ru-lanes">
      <p className="ru-lane-names" aria-hidden="true">{LANES.map((id) => <span key={id} data-stage={id}>{STAGES[id].replace(" Stage", "")}</span>)}</p>
      <div className="ru-lane-grid" style={{ height: toPx(lastHour * HOUR) }}>
        {hours.map((hour) => <span key={hour} className="ru-hour" style={{ top: toPx(hour) }}>{toTime(hour).replace(":00", "")}</span>)}
        {sessions.map((session) => {
          const { id, short, stage, start, end } = session;
          const isMine = summit.isMine(id);
          const place = { top: toPx(start), height: (end - start) * PX_PER_MINUTE, "--lane": LANES.indexOf(stage) } as CSSProperties;
          return (
            <button key={id} type="button" className="ru-block" data-stage={stage} data-mine={isMine} style={place} aria-label={`${short}, ${STAGES[stage]}, ${toRange(session)}${isMine ? ", in My Agenda" : ""}`} onClick={() => summit.openSession(id)}>
              {short}
            </button>
          );
        })}
      </div>
    </div>
  );
}
