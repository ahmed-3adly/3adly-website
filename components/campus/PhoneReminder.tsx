import { useEffect, useRef } from "react";

import { getBuilding, getTrip } from "./campus";
import { CampusMark } from "./CampusMark";
import type { CampusEvent } from "./events";
import { toClock } from "./format";
import { getReminder, toDate } from "./reminders";
import type { Campus } from "./useCampus";

interface PhoneReminderProps { campus: Campus; event: CampusEvent; minutes: number; shouldFocus: boolean }

/** The locked phone at the time of the reminder. The app is closed, and the message still comes. */
export function PhoneReminder({ campus, event, minutes, shouldFocus }: PhoneReminderProps) {
  const card = useRef<HTMLButtonElement>(null);
  const { title, date, time } = getReminder(event, minutes);
  const place = getBuilding(event.buildingId);
  const walk = getTrip(getBuilding(campus.positionId), place).walk;
  useEffect(() => {
    if (shouldFocus) card.current?.focus({ preventScroll: true });
  }, [shouldFocus]);

  return (
    <section className="cp-lock" aria-label="Your locked phone">
      <p>{toDate(date)}</p>
      <strong>{toClock(time)}</strong>
      <button ref={card} type="button" className="cp-push" onClick={() => { campus.setReminderId(null); campus.open("map", event.buildingId); }}>
        <CampusMark size={34} /><span><b>{title}</b><small>{place.name}, {toClock(event.start)}. {event.isToday ? `${walk} min on foot. Tap for the way` : "Tap for the way"}</small></span>
      </button>
      <button type="button" className="cp-link" onClick={() => campus.setReminderId(null)}>Back to the app</button>
    </section>
  );
}
