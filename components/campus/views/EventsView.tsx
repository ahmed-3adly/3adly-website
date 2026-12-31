import { useState } from "react";
import { Search } from "lucide-react";

import { Chips } from "../Chips";
import { getBuilding } from "../campus";
import { EventPhoto } from "../EventPhoto";
import { EVENT_KINDS, EVENTS } from "../events";
import { toClock, toCount } from "../format";
import type { Campus } from "../useCampus";

const FILTERS = ["All", "Going", "Free", ...EVENT_KINDS] as const;
type FilterName = (typeof FILTERS)[number];

export function EventsView({ campus }: { campus: Campus }) {
  const [filter, setFilter] = useState<FilterName>("All");
  const [text, setText] = useState("");
  const query = text.trim().toLowerCase();
  const shown = EVENTS.filter(({ name, by }) => `${name} ${by}`.toLowerCase().includes(query)).filter(({ id, kind, price }) => filter === "All" || filter === kind || (filter === "Going" && [...campus.savedEvents, ...campus.maybes].includes(id)) || (filter === "Free" && price === 0));
  return (
    <>
      <label className="cp-search"><Search size={18} aria-hidden="true" /><input type="search" value={text} placeholder="Event or club" aria-label="Search events" onChange={(event) => setText(event.target.value)} /></label>
      <Chips label="Kind of event" options={FILTERS} value={filter} onPick={setFilter} />
      {shown.length === 0 && <p className="cp-empty">{filter === "Going" && !query ? "No event yet. Say you are going, and it comes here." : "No event with this name. Try another word or kind."}</p>}
      <ul className="cp-events">
        {shown.map((event) => { const { id, name, day, start, buildingId, price, seats, friends } = event; return (
          <li key={id}><button type="button" onClick={() => campus.open("event", id)}>
            <EventPhoto event={event} shape={event.photo ? "wide" : undefined} />
            <span><small>{day}, {toClock(start)}</small><strong>{name}</strong><small>{getBuilding(buildingId).name}{friends.length > 0 && `. ${toCount(friends.length, "friend")} going`}</small><em>{campus.savedEvents.includes(id) ? "You are going" : campus.maybes.includes(id) ? "Maybe going" : seats === 0 ? "Full" : price === 0 ? "Free" : `${price} EGP`}</em></span>
          </button></li>
        ); })}
      </ul>
    </>
  );
}
