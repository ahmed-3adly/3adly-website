import { Check, Clock, Mic, Plus, Ticket } from "lucide-react";

import { STAGES, toRange, type Session } from "./sessions";
import type { Summit } from "./useSummit";

const ICON_SIZE = 16;
const NAMES_SHOWN = 2;

interface SessionCardProps {
  session: Session;
  summit: Summit;
}

export function SessionCard({ session, summit }: SessionCardProps) {
  const { id, title, stage, kind, speakers, seats } = session;
  const isMine = summit.isMine(id);
  const clash = !isMine && summit.getClash(session);
  const others = speakers.length - NAMES_SHOWN;
  const names = speakers.slice(0, NAMES_SHOWN).map(({ name }) => name).join(", ");
  return (
    <article className="ru-card" data-stage={stage}>
      <p className="ru-band"><strong>{STAGES[stage]}</strong><span>{kind}</span></p>
      <div className="ru-card-body">
        <h4><button type="button" onClick={() => summit.openSession(id)}>{title}</button></h4>
        {!seats && (
          <button type="button" className="ru-add" aria-pressed={isMine} aria-label={`${title}: in My Agenda`} onClick={() => summit.toggleMine(id)}>
            {isMine ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
          </button>
        )}
        <ul>
          <li><Clock size={ICON_SIZE} aria-hidden="true" />{toRange(session)}</li>
          <li><Mic size={ICON_SIZE} aria-hidden="true" />{others > 0 ? `${names} and ${others} more` : names}</li>
          {seats && <li className="ru-seats"><Ticket size={ICON_SIZE} aria-hidden="true" />{isMine ? "Your seat is booked" : `${summit.getSeatsLeft(session)} seats left`}</li>}
        </ul>
        {clash && <p className="ru-clash">Same time as {clash.short}</p>}
      </div>
    </article>
  );
}
