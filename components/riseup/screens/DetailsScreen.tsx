import { Check, Clock, MapPin, Plus, QrCode, Repeat2 } from "lucide-react";

import { Diamond } from "../Diamond";
import { MUSEUM, STAGES, toRange } from "../sessions";
import type { Summit } from "../useSummit";

const ICON_SIZE = 18;

export function DetailsScreen({ summit }: { summit: Summit }) {
  const { session } = summit;
  const { id, title, stage, kind, day, speakers, about, seats } = session;
  const isMine = summit.isMine(id);
  const clash = summit.getClash(session);
  return (
    <div className="ru-details">
      <article className="ru-card" data-stage={stage}>
        <p className="ru-band"><strong>{STAGES[stage]}</strong><span>{kind}</span></p>
        <div className="ru-card-body">
          <h4>{title}</h4>
          <div className="ru-when">
            <p>MAR<strong>{day}</strong></p>
            <ul><li><Clock size={ICON_SIZE} aria-hidden="true" />{toRange(session)}</li><li><MapPin size={ICON_SIZE} aria-hidden="true" />{MUSEUM}</li></ul>
          </div>
          {clash && (
            <div className="ru-overlap">
              <p><strong>Same time as {clash.short}</strong>{toRange(clash)}, {STAGES[clash.stage]}</p>
              {!isMine && <button type="button" onClick={() => summit.swapMine(clash.id, id)}><Repeat2 size={ICON_SIZE} aria-hidden="true" />Swap</button>}
            </div>
          )}
          <button type="button" className="ru-button" aria-pressed={isMine} onClick={() => summit.toggleMine(id)}>
            {isMine ? <Check size={ICON_SIZE} aria-hidden="true" /> : <Plus size={ICON_SIZE} aria-hidden="true" />}{getAction(isMine, seats && summit.getSeatsLeft(session))}
          </button>
          {isMine && seats && <button type="button" className="ru-button" data-quiet onClick={summit.openSeat}><QrCode size={ICON_SIZE} aria-hidden="true" />Show my seat code</button>}
        </div>
      </article>
      <h5>About</h5>
      <p className="ru-about">{about}</p>
      <h5>Speakers</h5>
      <ul className="ru-people">{speakers.map(({ name, role }) => <li key={name}><Diamond name={name} /><span><strong>{name}</strong>{role}</span></li>)}</ul>
    </div>
  );
}

function getAction(isMine: boolean, seatsLeft?: number): string {
  if (seatsLeft === undefined) return isMine ? "Remove from My Agenda" : "Add to My Agenda";
  return isMine ? "Give my seat back" : `Book a seat (${seatsLeft} left)`;
}
