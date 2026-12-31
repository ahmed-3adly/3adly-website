import { useState } from "react";
import { ArrowDownUp, MapPin } from "lucide-react";

import { FloorPlan } from "../FloorPlan";
import { BROKEN, findNearest, findRoom, getClassStop, getFloors, getFloorWay, getRoomInfo, getRooms, isSameStop, MAIN_DOOR, NEEDS, type Room, type RoomKind, type Stop } from "../floors";
import { RoomIcon } from "../RoomIcon";
import { Row } from "../Row";
import type { Campus } from "../useCampus";
import { WhereList } from "../WhereList";

/** Inside a building. The id is "library" or, for one room, "studios/D214". */
export function FloorView({ campus }: { campus: Campus }) {
  const [buildingId, asked = ""] = (campus.here.id ?? "library").split("/");
  const floors = getFloors(buildingId);
  const isNeed = NEEDS.some(({ kind }) => kind === asked);
  const classStop = getClassStop(buildingId, campus.positionId, campus.now);
  /** After a class here the student is in its room, unless that is the room they ask for. */
  const [from, setFrom] = useState<Stop>(classStop && classStop.room.name !== asked ? classStop : MAIN_DOOR);
  const [target, setTarget] = useState<Stop | undefined>(() => (isNeed ? findNearest(buildingId, asked as RoomKind, 0) : findRoom(buildingId, asked)));
  const [level, setLevel] = useState(target?.level ?? 0);
  const [isStepFree, setIsStepFree] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const rooms = getRooms(floors[level]);
  const info = target && getRoomInfo(buildingId, target.room.name, campus.now);
  const broken = BROKEN[buildingId];
  const isTwoFloors = target !== undefined && target.level !== from.level;
  const change = isStepFree ? "Lift" : `Stairs ${target && target.level < from.level ? "down" : "up"}`;
  const steps = target && [from.room.name, ...(isTwoFloors ? [change, floors[target.level].name] : []), target.room.name];
  const otherLevel = target && (level === from.level ? target.level : from.level);

  function handleNeed(kind: RoomKind) {
    const next = target?.room.kind === kind ? undefined : findNearest(buildingId, kind, level);
    setIsAsking(false);
    setTarget(next);
    if (next) setLevel(next.level);
  }

  function handleFrom(stop: Stop) {
    setFrom(stop);
    setLevel(stop.level);
    setIsAsking(false);
    if (target && isSameStop(stop, target)) setTarget(undefined);
  }

  function handleTarget(stop: Stop) {
    if (isSameStop(stop, from)) setFrom(MAIN_DOOR);
    setTarget(stop);
  }

  function handleSwap() {
    if (!target) return;
    setFrom(target);
    setTarget(from);
    setLevel(target.level);
  }

  return (
    <>
      <div className="cp-needs" role="group" aria-label="Find the nearest">
        {NEEDS.filter(({ kind }) => floors.some((floor) => getRooms(floor).some((room) => room.kind === kind))).map(({ kind, name }) => <button key={kind} type="button" aria-pressed={target?.room.kind === kind} onClick={() => handleNeed(kind)}><RoomIcon kind={kind} />{name}</button>)}
      </div>
      {floors.length > 1 && <div className="cp-levels" role="group" aria-label="Floor">{floors.map(({ name }, index) => <button key={name} type="button" aria-pressed={index === level} onClick={() => setLevel(index)}>{name}{from.level === index ? <i aria-label="You are here" /> : target?.level === index && <i data-end aria-label="The room is here" />}</button>)}</div>}
      <FloorPlan rooms={rooms} picked={target?.level === level ? target.room.name : undefined} way={target ? getFloorWay(rooms, level, from, target, isStepFree) : null} hasMainDoor={level === 0} onRoom={(room: Room) => (isAsking ? handleFrom({ level, room }) : handleTarget({ level, room }))} />
      {isAsking && <WhereList floorName={floors[level].name} rooms={rooms} level={level} classStop={classStop} onPick={handleFrom} />}
      {!isAsking && target && info && steps && (
        <>
          <div className="cp-route">
            <div><small>From</small><button type="button" onClick={() => setIsAsking(true)}><strong>{from.room.name}</strong><small>{floors[from.level].name}. You are here</small></button></div>
            <div><small>To</small><p><strong>{target.room.name}</strong><small>{floors[target.level].name}. {info.detail}</small></p></div>
            <button type="button" className="cp-round" aria-label="Change direction" onClick={handleSwap}><ArrowDownUp size={18} aria-hidden="true" /></button>
          </div>
          <ol className="cp-way" aria-label="The way">{steps.map((step, index) => <li key={index}>{step}</li>)}</ol>
          {isTwoFloors && otherLevel !== undefined && <button type="button" className="cp-button" onClick={() => setLevel(otherLevel)}>{otherLevel === from.level ? "Back to" : "Next,"} {floors[otherLevel].name.toLowerCase()}</button>}
          {isTwoFloors && <ul className="cp-checks cp-switches"><li><label><span><strong>Way without stairs</strong><small>{isStepFree ? "You take the lift" : "Use the lift instead"}</small></span><input type="checkbox" role="switch" checked={isStepFree} onChange={() => setIsStepFree(!isStepFree)} /></label></li></ul>}
          {broken && isStepFree && isTwoFloors && <p className="cp-warning">The lift here is under repair until {broken.until}. {broken.help}</p>}
          {info.place && info.action && <button type="button" className="cp-button" data-quiet onClick={() => info.place && campus.open(info.place.view, info.place.id)}>{info.action}</button>}
          <button type="button" className="cp-link" onClick={() => campus.setNote(`Told the building team: ${target.room.name}, ${floors[target.level].name.toLowerCase()}`)}>Something is broken here</button>
        </>
      )}
      {!isAsking && !target && (
        <>
          {broken && <p className="cp-warning">The {broken.kind} is under repair until {broken.until}. {broken.help}</p>}
          <ul className="cp-list"><Row lead={<MapPin size={19} aria-hidden="true" />} title={`Start: ${from.room.name}`} detail={`${floors[from.level].name}. Tap if you are somewhere else`} onOpen={() => setIsAsking(true)} /></ul>
          <h4 className="cp-title">On this floor</h4>
          <ul className="cp-list">{rooms.filter(({ kind }) => kind === "room").map((room) => <Row key={room.name} title={room.name} detail={getRoomInfo(buildingId, room.name, campus.now).detail} onOpen={() => handleTarget({ level, room })} />)}</ul>
        </>
      )}
    </>
  );
}
