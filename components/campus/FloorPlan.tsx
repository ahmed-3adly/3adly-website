import { DoorOpen } from "lucide-react";

import { FLOOR_PLAN, type Room } from "./floors";
import { RoomIcon } from "./RoomIcon";

interface FloorPlanProps {
  rooms: Room[];
  picked?: string;
  /** The dot stands at the start of it, because that is where the student is. */
  way: [number, number][] | null;
  hasMainDoor: boolean;
  onRoom: (room: Room) => void;
}

const toPercent = (value: number, total: number) => `${(value / total) * 100}%`;

export function FloorPlan({ rooms, picked, way, hasMainDoor, onRoom }: FloorPlanProps) {
  const start = way?.[0];
  return (
    <div className="cp-floor">
      {hasMainDoor && <span className="cp-floor-door"><DoorOpen size={16} aria-hidden="true" /><span className={way ? "sr-only" : undefined}>Main door</span></span>}
      {rooms.map((room) => {
        const { name, kind, box: [x, y, width, height] } = room;
        return <button key={name} type="button" data-kind={kind} aria-label={name} aria-pressed={name === picked} style={{ left: toPercent(x, FLOOR_PLAN.width), top: toPercent(y, FLOOR_PLAN.height), width: toPercent(width, FLOOR_PLAN.width), height: toPercent(height, FLOOR_PLAN.height) }} onClick={() => onRoom(room)}>{kind === "room" ? name : <RoomIcon kind={kind} size={20} />}</button>;
      })}
      {way && start && <svg viewBox={`0 0 ${FLOOR_PLAN.width} ${FLOOR_PLAN.height}`} aria-hidden="true"><path d={`M${way.map((point) => point.join(" ")).join("L")}`} /><circle cx={start[0]} cy={start[1]} r="6" /></svg>}
    </div>
  );
}
