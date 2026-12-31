import { Bell, BookOpen, Bus, CreditCard, Pin, QrCode, UserRound } from "lucide-react";

import { METHODS } from "../activity";
import { Avatar } from "../Avatar";
import { getStop } from "../buses";
import { CLASSES, PAPERS, PROGRESS } from "../campusLife";
import { MESSAGES } from "../onboarding/content";
import { getPerson } from "../people";
import { Row } from "../Row";
import { getService, STUDENT } from "../services";
import { AUTO_TOP_UP, type Campus } from "../useCampus";

export function ProfileView({ campus }: { campus: Campus }) {
  const { homeStopId, pins, quiet, hasAutoTopUp, isFrozen, askedPapers } = campus;
  const { credits, allCredits, average, advisorId } = PROGRESS;
  const advisor = getPerson(advisorId);
  return (
    <>
      <section className="cp-profile">
        <Avatar name={STUDENT.name} isBig />
        <div><h4>{STUDENT.name}</h4><p>{STUDENT.faculty}</p><p>{STUDENT.number}</p></div>
        <button type="button" className="cp-round" aria-label="Show my pass" onClick={() => campus.openTab("pass")}><QrCode size={20} aria-hidden="true" /></button>
        <dl><div><dt>Average</dt><dd>{average}</dd></div><div><dt>Courses now</dt><dd>{CLASSES.length}</dd></div><div><dt>Credits</dt><dd>{credits} of {allCredits}</dd></div></dl>
        <progress className="cp-progress" max={allCredits} value={credits} aria-label="Credits finished" />
      </section>
      <h4 className="cp-title">Study</h4>
      <ul className="cp-list">
        <Row lead={<BookOpen size={19} aria-hidden="true" />} title="Marks and files" detail="All your courses" onOpen={() => campus.open("courses")} />
        <Row lead={<UserRound size={19} aria-hidden="true" />} title="My advisor" detail={advisor.name} onOpen={() => campus.open("person", advisorId)} />
      </ul>
      <h4 className="cp-title">My app</h4>
      <ul className="cp-list">
        <Row lead={<Bus size={19} aria-hidden="true" />} title="My bus stop" detail={homeStopId ? getStop(homeStopId).name : "I do not take the bus"} onOpen={() => campus.open("buses")} />
        <Row lead={<Pin size={19} aria-hidden="true" />} title="Shortcuts" detail={pins.map((id) => getService(id).name).join(", ")} onOpen={() => campus.open("pins")} />
        <Row lead={<Bell size={19} aria-hidden="true" />} title="Updates" detail={`${MESSAGES.length - quiet.length} of ${MESSAGES.length} kinds are on`} onOpen={() => campus.open("updates")} />
      </ul>
      <h4 className="cp-title">Money</h4>
      <ul className="cp-checks cp-switches"><li><label><span><strong>Never run out</strong><small>Add {AUTO_TOP_UP} EGP when a payment needs it</small></span><input type="checkbox" role="switch" checked={hasAutoTopUp} onChange={() => campus.setHasAutoTopUp(!hasAutoTopUp)} /></label></li><li><label><span><strong>Freeze my wallet</strong><small>{isFrozen ? "Nothing can be paid now" : "Lost your card? Stop all payments"}</small></span><input type="checkbox" role="switch" checked={isFrozen} onChange={() => campus.setIsFrozen(!isFrozen)} /></label></li></ul>
      <ul className="cp-list"><Row lead={<CreditCard size={19} aria-hidden="true" />} title={METHODS[0].name} detail="Used for top ups" /></ul>
      <h4 className="cp-title">Papers</h4>
      <ul className="cp-list">{PAPERS.map(({ id, name, detail }) => <Row key={id} title={name} detail={detail} end={askedPapers.includes(id) ? "Asked" : <button type="button" className="cp-small" aria-label={`Ask for ${name}`} onClick={() => campus.setAskedPapers([...askedPapers, id])}>Ask</button>} />)}</ul>
    </>
  );
}
