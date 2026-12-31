import { useState } from "react";
import { Siren } from "lucide-react";

import { Avatar } from "../Avatar";
import { VISIT_REASONS, VISIT_TIMES } from "../campusLife";
import { Chips } from "../Chips";
import { getPerson } from "../people";
import { Row } from "../Row";
import { VISIT_CANCEL_HOURS, VISIT_LATE } from "../rules";
import type { Campus } from "../useCampus";

export function ClinicView({ campus }: { campus: Campus }) {
  const { visit, setVisit } = campus;
  const doctor = getPerson("rania");
  const [reason, setReason] = useState<(typeof VISIT_REASONS)[number]>(visit?.reason ?? VISIT_REASONS[0]);
  const [time, setTime] = useState(visit?.time ?? VISIT_TIMES[0]);
  if (visit) {
    return (
      <>
        <section className="cp-order"><p>Visit booked, Sunday</p><strong>{visit.time}</strong><p>With {doctor.name}. Bring your pass.</p></section>
        <p className="cp-hint">Only the clinic can see your reason: {visit.reason.toLowerCase()}.</p>
        <ul className="cp-checks cp-switches"><li><label><span><strong>Tell my Sunday teacher</strong><small>They see the time, not the reason</small></span><input type="checkbox" role="switch" checked={visit.isShared ?? false} onChange={() => setVisit({ ...visit, isShared: !visit.isShared })} /></label></li></ul>
        <p className="cp-hint">Cancel up to {VISIT_CANCEL_HOURS} hours before. If you are more than {VISIT_LATE} minutes late, the nurse finds you a new time.</p>
        <button type="button" className="cp-button" onClick={() => campus.open("map", "clinic")}>Show the way</button>
        <button type="button" className="cp-button" data-quiet onClick={() => setVisit(null)}>Change or cancel</button>
      </>
    );
  }
  return (
    <>
      <ul className="cp-list"><Row lead={<Siren size={19} aria-hidden="true" />} title="Need help now?" detail="Campus emergency, dial 1111" onOpen={() => campus.setNote("Calling 1111. This is a sample.")} /><Row lead={<Avatar name={doctor.name} />} title={doctor.name} detail={doctor.hours} onOpen={() => campus.open("person", doctor.id)} /></ul>
      <h4 className="cp-title">What do you need?</h4>
      <Chips label="Reason" columns={2} options={VISIT_REASONS} value={reason} onPick={setReason} />
      <h4 className="cp-title">Free times on Sunday</h4>
      <Chips label="Time" options={VISIT_TIMES} value={time} onPick={setTime} />
      <button type="button" className="cp-button" onClick={() => setVisit({ time, reason })}>Book {time}</button>
      <p className="cp-hint">Visits are free for students. The reason stays private.</p>
    </>
  );
}
