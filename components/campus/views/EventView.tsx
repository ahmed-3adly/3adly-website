import { BellRing, CalendarCheck, CalendarPlus } from "lucide-react";

import { getBuilding } from "../campus";
import { EventPhoto } from "../EventPhoto";
import { getEvent, PLACE_IN_LINE } from "../events";
import { toClock } from "../format";
import { getStepsAfterEvent } from "../handOffs";
import { NextSteps } from "../NextSteps";
import { PayBar } from "../PayBar";
import { getPerson } from "../people";
import { getReminderName } from "../reminders";
import { Row } from "../Row";
import { DOORS_OPEN } from "../rules";
import type { Campus } from "../useCampus";

export function EventView({ campus }: { campus: Campus }) {
  const event = getEvent(campus.here.id ?? "");
  const { name, by, about, day, isToday, start, end, buildingId, price, seats, id, language, friends, contactId } = event;
  const contact = getPerson(contactId);
  const isSaved = campus.savedEvents.includes(id);
  // The plan holds classes and bookings from every service, so any of them can clash.
  const clash = isToday && campus.plan.find((item) => item.id !== id && item.start < end && start < item.end);
  const isOver = isToday && start < campus.now;
  const isLate = isToday && campus.now > start - DOORS_OPEN;
  const isMaybe = campus.maybes.includes(id);
  const reminder = campus.calendar[id];
  const isWaiting = campus.waits.includes(id);
  return (
    <>
      {event.photo && <EventPhoto event={event} shape="wide" />}
      <section className="cp-event"><p>{by}</p><h4>{name}</h4><p>{about}</p></section>
      {(isSaved || isMaybe) && (
        <>
          <h4 className="cp-title">{isSaved ? "You are going" : "You are maybe going"}</h4>
          <ul className="cp-list">
            <Row lead={reminder === undefined ? <CalendarPlus size={19} aria-hidden="true" /> : <CalendarCheck size={19} aria-hidden="true" />} title={reminder === undefined ? "Add to my phone calendar" : "In your phone calendar"} detail={reminder === undefined ? "With a reminder" : `Reminder ${getReminderName(reminder)} before`} onOpen={() => campus.setSheet({ kind: "calendar", id })} />
            {reminder !== undefined && <Row lead={<BellRing size={19} aria-hidden="true" />} title="See the reminder" detail="How it looks on your locked phone" onOpen={() => campus.setReminderId(id)} />}
          </ul>
        </>
      )}
      <dl className="cp-facts">
        <div><dt>When</dt><dd>{day}, {toClock(start)} to {toClock(end)}</dd></div>
        <div><dt>Where</dt><dd>{getBuilding(buildingId).name}</dd></div>
        <div><dt>Seats</dt><dd>{seats === 0 ? "Full" : `${seats - Number(isSaved)} left`}</dd></div>
        <div><dt>Language</dt><dd>{language}</dd></div>
        {friends.length > 0 && <div><dt>Friends going</dt><dd>{friends.join(", ")}</dd></div>}
      </dl>
      {clash && !isOver && <p className="cp-warning">You have {clash.name} at the same time, {toClock(clash.start)} to {toClock(clash.end)}.</p>}
      <NextSteps steps={isOver ? [] : getStepsAfterEvent(campus, event).slice(0, isSaved ? undefined : 1)} />
      <ul className="cp-list"><Row title="Ask about this event" detail={contact.name} onOpen={() => campus.open("person", contact.id)} /></ul>
      {isMaybe && !isSaved && <p className="cp-hint">No seat is kept for you. {seats} are left now.</p>}
      {isSaved && <p className="cp-hint">{isLate ? "The doors are open. It is too late to give the seat back." : `Your money comes back until the doors open${isToday ? `, ${toClock(start - DOORS_OPEN)}` : ""}.`}</p>}
      {isSaved && !isLate && <button type="button" className="cp-button" data-quiet onClick={() => campus.leaveEvent(event)}>I cannot go, give my seat back</button>}
      {!isSaved && seats === 0 && <><p className="cp-hint">{isWaiting ? `You are number ${PLACE_IN_LINE} in line. We tell you when a seat is free.` : "All seats are saved. Two people are waiting."}</p><button type="button" className="cp-button" data-quiet={isWaiting || undefined} onClick={() => campus.toggleWait(id)}>{isWaiting ? "Leave the line" : "Wait for a seat"}</button></>}
      {!isSaved && !isOver && seats > 0 && <button type="button" className="cp-button" data-quiet aria-pressed={isMaybe} onClick={() => campus.toggleMaybe(event)}>{isMaybe ? "Not going any more" : "Maybe, remind me"}</button>}
      {!isSaved && seats > 0 && <PayBar campus={campus} price={price} label={isOver ? "Already started" : price === 0 ? "I am going" : "Save a seat"} isOff={isOver} onPay={() => campus.saveEvent(event)} />}
    </>
  );
}
