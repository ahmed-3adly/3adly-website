import { DoorOpen, GraduationCap, MapPin } from "lucide-react";

import { MAIN_DOOR, type Room, type Stop } from "./floors";
import { Row } from "./Row";

interface WhereListProps {
  floorName: string;
  rooms: Room[];
  level: number;
  /** The room of the class the student just had here. */
  classStop?: Stop;
  onPick: (stop: Stop) => void;
}

/** A phone cannot tell the floor, so the student says it: with the plan above or with this list. */
export function WhereList({ floorName, rooms, level, classStop, onPick }: WhereListProps) {
  return (
    <>
      <h4 className="cp-title">Where are you now?</h4>
      <ul className="cp-list">
        <Row lead={<DoorOpen size={19} aria-hidden="true" />} title={MAIN_DOOR.room.name} detail="You are coming in" onOpen={() => onPick(MAIN_DOOR)} />
        {classStop && <Row lead={<GraduationCap size={19} aria-hidden="true" />} title={`${classStop.room.name}, your last class`} detail="You are still there" onOpen={() => onPick(classStop)} />}
      </ul>
      <h4 className="cp-title">Or a room on {floorName.toLowerCase()}</h4>
      <ul className="cp-list">{rooms.filter(({ kind }) => kind === "room").map((room) => <Row key={room.name} lead={<MapPin size={19} aria-hidden="true" />} title={room.name} detail="I am here" onOpen={() => onPick({ level, room })} />)}</ul>
    </>
  );
}
