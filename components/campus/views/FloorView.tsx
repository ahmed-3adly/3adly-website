import { useState } from "react";

import { FloorPlan } from "../FloorPlan";
import { BROKEN, findRoom, getFloors, getFloorWay, getRoomInfo, getRooms, NEEDS, type Room, type RoomKind } from "../floors";
import { RoomIcon } from "../RoomIcon";
import { Row } from "../Row";
import type { Campus } from "../useCampus";

/** Inside a building. The id is "library" or, for one room, "studios/D214". */
export function FloorView({ campus }: { campus: Campus }) {
  const [buildingId, asked = ""] = (campus.here.id ?? "library").split("/");
  const floors = getFloors(buildingId);
  const isNeed = NEEDS.some(({ kind }) => kind === asked);
  const start = isNeed ? findKind(asked as RoomKind, 0) : findRoom(buildingId, asked);
  const [target, setTarget] = useState(start);
  const [level, setLevel] = useState(start?.level ?? 0);
  const [isStepFree, setIsStepFree] = useState(false);
  const rooms = getRooms(floors[level]);
  const hasLift = rooms.some(({ kind }) => kind === "lift");
  const info = target && getRoomInfo(buildingId, target.room.name, campus.now);

  /** The nearest one: this floor first, then the closest other floor. */
  function findKind(kind: RoomKind, from: number) {
    const order = floors.map((_, index) => index).toSorted((a, b) => Math.abs(a - from) - Math.abs(b - from));
    for (const index of order) {
      const room = getRooms(floors[index]).find((item) => item.kind === kind);
      if (room) return { level: index, room };
    }
    return undefined;
  }

  function handleNeed(kind: RoomKind) {
    const next = target?.room.kind === kind ? undefined : findKind(kind, level);
    setTarget(next);
    if (next) setLevel(next.level);
  }

  const broken = BROKEN[buildingId];
  const change = isStepFree ? "lift" : "stairs";
  const steps = target && (target.level === 0 ? ["Main door", target.room.name] : ["Main door", isStepFree ? "Lift" : "Stairs", floors[target.level].name, target.room.name]);

  return (
    <>
      <div className="cp-needs" role="group" aria-label="Find the nearest">
        {NEEDS.filter(({ kind }) => floors.some((floor) => getRooms(floor).some((room) => room.kind === kind))).map(({ kind, name }) => <button key={kind} type="button" aria-pressed={target?.room.kind === kind} onClick={() => handleNeed(kind)}><RoomIcon kind={kind} />{name}</button>)}
      </div>
      {floors.length > 1 && <div className="cp-levels" role="group" aria-label="Floor">{floors.map(({ name }, index) => <button key={name} type="button" aria-pressed={index === level} onClick={() => setLevel(index)}>{name}{target?.level === index && <i aria-label="The room is here" />}</button>)}</div>}
      <FloorPlan rooms={rooms} picked={target?.level === level ? target.room.name : undefined} way={target ? getFloorWay(rooms, level, target, isStepFree) : null} hasMainDoor={level === 0} onRoom={(room: Room) => setTarget({ level, room })} />
      {target && info && steps ? (
        <>
          <section className="cp-place"><h4>{target.room.name}</h4><p>{floors[target.level].name}. {info.detail}</p></section>
          <ol className="cp-way" aria-label="The way">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
          {target.level > 0 && hasLift && target.room.kind !== "lift" && target.room.kind !== "stairs" && <ul className="cp-checks cp-switches"><li><label><span><strong>Way without stairs</strong><small>{change === "lift" ? "You take the lift" : "Use the lift instead"}</small></span><input type="checkbox" role="switch" checked={isStepFree} onChange={() => setIsStepFree(!isStepFree)} /></label></li></ul>}
          {broken && isStepFree && <p className="cp-warning">The lift here is under repair until {broken.until}. {broken.help}</p>}
          {info.place && info.action && <button type="button" className="cp-button" data-quiet onClick={() => info.place && campus.open(info.place.view, info.place.id)}>{info.action}</button>}
          <button type="button" className="cp-link" onClick={() => campus.setNote(`Told the building team: ${target.room.name}, ${floors[target.level].name.toLowerCase()}`)}>Something is broken here</button>
        </>
      ) : (
        <>
          {broken && <p className="cp-warning">The {broken.kind} is under repair until {broken.until}. {broken.help}</p>}
          <h4 className="cp-title">On this floor</h4>
          <ul className="cp-list">{rooms.filter(({ kind }) => kind === "room").map((room) => <Row key={room.name} title={room.name} detail={getRoomInfo(buildingId, room.name, campus.now).detail} onOpen={() => setTarget({ level, room })} />)}</ul>
        </>
      )}
    </>
  );
}
