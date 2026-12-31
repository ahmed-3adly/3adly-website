import { useState } from "react";
import { Plus, Search } from "lucide-react";

import { CLASSES } from "../campusLife";
import { PEOPLE } from "../people";
import { BUILDINGS } from "../campus";
import { DISHES } from "../dining";
import { EVENTS } from "../events";
import { toMoney } from "../format";
import { Row } from "../Row";
import { getNews } from "../news";
import { getService, SERVICES, type ServiceId } from "../services";
import type { Campus, ViewId } from "../useCampus";

interface Found { key: string; title: string; detail: string; view: ViewId; id?: string }

const MOST_FOUND = 7;
const isIn = (query: string, ...words: string[]) => words.join(" ").toLowerCase().includes(query);
/** Grouped by what a student wants to do. The wallet stands above them, because all of them use it. */
const GROUPS: { name: string; ids: ServiceId[] }[] = [
  { name: "Get around", ids: ["buses", "bikes", "map"] },
  { name: "Study", ids: ["courses", "library", "people"] },
  { name: "Eat, meet, feel well", ids: ["dining", "events", "clinic"] },
  { name: "Yours", ids: ["first", "pins"] },
];

/** One search for services, dishes, people, places, classes and events. */
function find(text: string): Found[] {
  const query = text.trim().toLowerCase();
  if (!query) return [];
  return [
    ...SERVICES.filter(({ name, words }) => isIn(query, name, words)).map(({ id, name }) => ({ key: id, title: name, detail: "Service", view: id })),
    ...DISHES.filter(({ name, about }) => isIn(query, name, about)).map(({ id, name, price, kitchenId }) => ({ key: `d-${id}`, title: name, detail: `Food, ${price} EGP`, view: "kitchen" as const, id: kitchenId })),
    ...PEOPLE.filter(({ name, job }) => isIn(query, name, job)).map(({ id, name, job }) => ({ key: `p-${id}`, title: name, detail: job, view: "person" as const, id })),
    ...CLASSES.filter(({ name, room }) => isIn(query, name, room)).map(({ id, name, room }) => ({ key: `c-${id}`, title: name, detail: `Class, room ${room}`, view: "course" as const, id })),
    ...BUILDINGS.filter(({ name }) => isIn(query, name)).map(({ id, name, about }) => ({ key: `b-${id}`, title: name, detail: about, view: "map" as const, id })),
    ...EVENTS.filter(({ name, kind, by }) => isIn(query, name, kind, by)).map(({ id, name, day }) => ({ key: `e-${id}`, title: name, detail: `Event, ${day.toLowerCase()}`, view: "event" as const, id })),
  ].slice(0, MOST_FOUND);
}

export function AllView({ campus }: { campus: Campus }) {
  const [text, setText] = useState("");
  const found = find(text);
  return (
    <div className="cp-all">
      <h3>Services</h3>
      <label className="cp-search"><Search size={18} aria-hidden="true" /><input type="search" value={text} placeholder="Koshary, D214, Dr. Hala" aria-label="Search the campus" onChange={(event) => setText(event.target.value)} /></label>
      {text.trim() ? (
        found.length > 0 ? <ul className="cp-list">{found.map(({ key, title, detail, view, id }) => <Row key={key} title={title} detail={detail} onOpen={() => campus.open(view, id)} />)}</ul> : <p className="cp-empty">Nothing on campus is called “{text.trim()}”. Try a room number, a dish or a person.</p>
      ) : (
        <>
          <section className="cp-strip">
            <button type="button" onClick={() => campus.open("wallet")}><small>Wallet</small><strong>{toMoney(campus.balance)} EGP</strong></button>
            <button type="button" onClick={() => campus.setSheet({ kind: "topup" })}><Plus size={18} aria-hidden="true" />Top up</button>
          </section>
          {GROUPS.map(({ name, ids }) => (
            <section key={name}>
              <h4>{name}</h4>
              <ul className="cp-tiles">{ids.map((id) => { const { name: title, icon: Icon } = getService(id); return <li key={id}><button type="button" data-place={id} onClick={() => campus.open(id)}><Icon size={22} aria-hidden="true" /><strong>{title}</strong><small>{getNews(campus, id)}</small></button></li>; })}</ul>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
