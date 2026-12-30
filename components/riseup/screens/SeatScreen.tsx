import { QrCode } from "lucide-react";

import { MUSEUM, STAGES, toRange } from "../sessions";
import type { Summit } from "../useSummit";

const CODE_SIZE = 150;

export function SeatScreen({ summit }: { summit: Summit }) {
  const { title, day, stage, seats, speakers } = summit.session;
  return (
    <div className="ru-seat">
      <article className="ru-pass" data-stage={stage}>
        <div className="ru-pass-head"><p>{STAGES[stage]}</p><h4>{title}</h4><p>{speakers.map(({ name }) => name).join(" and ")}</p></div>
        <dl>
          <div><dt>Day</dt><dd>{day} March</dd></div>
          <div><dt>Time</dt><dd>{toRange(summit.session)}</dd></div>
          <div><dt>Seats</dt><dd>1 of {seats}</dd></div>
          <div><dt>Place</dt><dd>{MUSEUM}</dd></div>
        </dl>
        <div className="ru-pass-code"><QrCode size={CODE_SIZE} strokeWidth={1} role="img" aria-label="Sample seat code" /></div>
      </article>
      <p>This code is for your seat only. It is not your ticket to the event.</p>
    </div>
  );
}
