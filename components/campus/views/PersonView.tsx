import { Mail, Map, Phone } from "lucide-react";

import { Avatar } from "../Avatar";
import { getBuilding } from "../campus";
import { CLASSES } from "../campusLife";
import { getPerson, toEmail } from "../people";
import { Row } from "../Row";
import type { Campus } from "../useCampus";

export function PersonView({ campus }: { campus: Campus }) {
  const { name, job, buildingId, room, hours, phone, kind } = getPerson(campus.here.id ?? "");
  const lesson = CLASSES.find(({ teacher }) => teacher === name);
  return (
    <>
      <section className="cp-person"><Avatar name={name} isBig /><h4>{name}</h4><p>{job}</p></section>
      <div className="cp-actions">
        <button type="button" onClick={() => campus.setNote(`Calling ${phone}. This is a sample.`)}><Phone size={20} aria-hidden="true" />Call</button>
        <button type="button" onClick={() => campus.setNote("Email ready to write. This is a sample.")}><Mail size={20} aria-hidden="true" />Email</button>
        <button type="button" onClick={() => campus.open("floor", `${buildingId}/${room}`)}><Map size={20} aria-hidden="true" />Find</button>
      </div>
      <dl className="cp-facts">
        <div><dt>Place</dt><dd>{getBuilding(buildingId).name}, {room}</dd></div>
        <div><dt>Hours</dt><dd>{hours}</dd></div>
        <div><dt>Phone</dt><dd>{phone}, on campus</dd></div>
        <div><dt>Email</dt><dd>{toEmail(name)}</dd></div>
      </dl>
      {lesson && <ul className="cp-list"><Row title={lesson.name} detail="Your course with this teacher" onOpen={() => campus.open("course", lesson.id)} /></ul>}
      {kind !== "Help" && <button type="button" className="cp-button" onClick={() => campus.setNote(`Asked ${name} for a meeting`)}>Ask for a meeting</button>}
    </>
  );
}
