import { useState } from "react";

import { getBuilding } from "../campus";
import { Chips } from "../Chips";
import type { CampusEvent } from "../events";
import { toClock } from "../format";
import { getReminderName, REMINDERS, toDate } from "../reminders";
import { getService } from "../services";
import type { Campus } from "../useCampus";

/** The phone's own calendar, with the event next to the rest of the day. */
export function CalendarSheet({ campus, event }: { campus: Campus; event: CampusEvent }) {
  const { id, name, date, start, end, buildingId, isToday } = event;
  const saved = campus.calendar[id];
  const [reminder, setReminder] = useState(getReminderName(saved ?? REMINDERS[0].minutes));
  const minutes = REMINDERS.find((item) => item.name === reminder)?.minutes ?? REMINDERS[0].minutes;
  const others = isToday ? campus.plan.filter((item) => item.id !== id && item.end > campus.now) : [];
  const day = [...others, { id, name, start, end, detail: getBuilding(buildingId).name, service: "events" as const }].toSorted((a, b) => a.start - b.start);
  return (
    <>
      <h5 className="cp-title">{toDate(date)}</h5>
      <ol className="cp-calendar">{day.map((item) => { const Icon = getService(item.service).icon; return <li key={item.id} data-new={item.id === id || undefined}><time>{toClock(item.start)}</time><p><strong>{item.name}</strong><small>{item.detail}, until {toClock(item.end)}</small></p><Icon size={18} aria-hidden="true" /></li>; })}</ol>
      <h5 className="cp-title">Remind me before</h5>
      <Chips<string> columns={3} label="Reminder" options={REMINDERS.map((item) => item.name)} value={reminder} onPick={setReminder} />
      <p className="cp-hint">If the time or the place changes, your calendar changes too. Campus cannot read your other plans.</p>
      <button type="button" className="cp-button" onClick={() => campus.addToCalendar(event, minutes)}>{saved === undefined ? "Add to my calendar" : "Save"}</button>
      <button type="button" className="cp-link" onClick={() => (saved === undefined ? campus.setSheet(null) : campus.removeFromCalendar(id))}>{saved === undefined ? "Not now" : "Remove from my calendar"}</button>
    </>
  );
}
