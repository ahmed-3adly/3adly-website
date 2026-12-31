import { useState } from "react";
import { Bike, Footprints, Layers, Search } from "lucide-react";

import { BUILDINGS, getBuilding, getFare, getNearStations, getTrip } from "../campus";
import { CampusPlan } from "../CampusPlan";
import { CLASSES } from "../campusLife";
import { PEOPLE } from "../people";
import { KITCHENS } from "../dining";
import { EVENTS } from "../events";
import { findRoom, getFloors } from "../floors";
import { toClock, toCount, toInline, toMoney } from "../format";
import { Row } from "../Row";
import { getService } from "../services";
import type { Campus, Place } from "../useCampus";

interface Inside { key: string; title: string; detail: string; place: Place }

/** What other services have in this building. */
function getInside(buildingId: string, now: number): Inside[] {
  return [
    ...(buildingId === "food" ? KITCHENS.map(({ id, name, wait }) => ({ key: id, title: name, detail: `Order now, ready ${toClock(now + wait)}`, place: { view: "kitchen" as const, id } })) : []),
    ...(buildingId === "gate" ? [{ key: "buses", title: "Buses", detail: "All lines start here", place: { view: "buses" as const } }] : []),
    ...(buildingId === "library" ? [{ key: "library", title: "Study rooms and books", detail: "2 rooms free today", place: { view: "library" as const } }] : []),
    ...(buildingId === "clinic" ? [{ key: "clinic", title: "Book a visit", detail: "Free for students", place: { view: "clinic" as const } }] : []),
    ...EVENTS.filter((event) => event.buildingId === buildingId).map(({ id, name, day, start }) => ({ key: id, title: name, detail: `${day}, ${toClock(start)}`, place: { view: "event" as const, id } })),
    ...PEOPLE.filter((person) => person.buildingId === buildingId).map(({ id, name, hours }) => ({ key: id, title: name, detail: hours, place: { view: "person" as const, id } })),
  ];
}

/** Any room on any floor, by its number or name. */
function findRoomPlace(text: string) {
  const query = text.trim().toLowerCase();
  if (query.length < 3) return undefined;
  for (const { id } of BUILDINGS) {
    const name = getFloors(id).flatMap(({ top, bottom }) => [...top, ...bottom]).map(([room]) => room).find((room) => room.toLowerCase().startsWith(query));
    if (name) return { buildingId: id, room: name };
  }
  return undefined;
}

function findBuilding(text: string) {
  const query = text.trim().toLowerCase();
  if (!query) return undefined;
  const lesson = CLASSES.find(({ room, name }) => `${room} ${name}`.toLowerCase().includes(query));
  const place = findRoomPlace(query);
  const person = PEOPLE.find(({ name }) => name.toLowerCase().includes(query));
  return BUILDINGS.find(({ name }) => name.toLowerCase().includes(query)) ?? (lesson ? getBuilding(lesson.buildingId) : person && getBuilding(person.buildingId)) ?? (place && getBuilding(place.buildingId));
}

export function MapView({ campus }: { campus: Campus }) {
  const { now, plan, positionId } = campus;
  const upcoming = plan.filter(({ end }) => end > now);
  // Other screens open the map with "studios" or, for one room, "studios/D214".
  const [askedId, askedRoom] = campus.here.id?.split("/") ?? [];
  const [room, setRoom] = useState(askedRoom);
  const [toId, setToId] = useState(askedId ?? upcoming[0]?.buildingId ?? "library");
  const [text, setText] = useState("");
  const from = getBuilding(positionId);
  const to = getBuilding(toId);
  const trip = getTrip(from, to);
  const mine = upcoming.filter(({ buildingId }) => buildingId === toId);
  const floors = getFloors(toId);
  const inRoom = room && findRoom(toId, room);
  const station = getNearStations(from).find(({ bikes }) => bikes > 0);

  function handleSearch(next: string) {
    setText(next);
    const found = findBuilding(next);
    if (!found) return;
    const place = findRoomPlace(next);
    setToId(found.id);
    setRoom(place?.buildingId === found.id ? place.room : undefined);
  }

  return (
    <>
      <label className="cp-search"><Search size={18} aria-hidden="true" /><input type="search" value={text} placeholder="Room, building or person" aria-label="Search the map" onChange={(event) => handleSearch(event.target.value)} /></label>
      {text.trim() && !findBuilding(text) && <p className="cp-hint" role="status">Not on the map. Try D214 or Theatre.</p>}
      <CampusPlan from={from} to={to} busyIds={upcoming.map(({ buildingId }) => buildingId)} onBuilding={({ id }) => { setToId(id); setText(""); setRoom(undefined); }} />
      <section className="cp-place"><h4>{to.name}</h4><p>{from === to ? "You are here" : `From ${from.name.toLowerCase()}. ${to.about}`}</p></section>
      <ul className="cp-list cp-inside"><Row lead={<Layers size={19} aria-hidden="true" />} title={inRoom ? `${room} is on ${floors[inRoom.level].name.toLowerCase()}` : "Inside the building"} detail={inRoom ? "Show the way from the door" : `${toCount(floors.length, "floor")}, rooms, toilets and lift`} onOpen={() => campus.open("floor", inRoom ? `${toId}/${room}` : toId)} /></ul>
      {from !== to && (
        <div className="cp-pair cp-trips">
          <button type="button" onClick={() => campus.startWalk(toId)}><Footprints size={20} aria-hidden="true" /><span><strong>{trip.walk} min</strong>on foot</span></button>
          <button type="button" onClick={() => campus.open("bikes", `${station?.id}>${toId}`)}><Bike size={20} aria-hidden="true" /><span><strong>{trip.bike} min</strong>by bike, {toMoney(getFare(trip.bike))} EGP</span></button>
        </div>
      )}
      {mine.length > 0 && <><h4 className="cp-title">Yours, here today</h4><ul className="cp-list">{mine.map(({ id, service, name, start, detail, place }) => { const Icon = getService(service).icon; return <Row key={id} lead={<Icon size={19} aria-hidden="true" />} title={name} detail={`${toClock(start)}, ${toInline(detail)}`} onOpen={place.view === "map" ? undefined : () => campus.open(place.view, place.id)} />; })}</ul></>}
      <h4 className="cp-title">What is here</h4>
      <ul className="cp-list">{getInside(toId, now).map(({ key, title, detail, place }) => <Row key={key} title={title} detail={detail} onOpen={() => campus.open(place.view, place.id)} />)}</ul>
    </>
  );
}
