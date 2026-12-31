import { getService, type ServiceId } from "./services";

/** The shortcuts of the first page. Without `onOpen` it is only a picture of them. */
export function PinRow({ pins, onOpen }: { pins: ServiceId[]; onOpen?: (id: ServiceId) => void }) {
  return (
    <ul className="cp-pins" aria-label="Shortcuts">
      {pins.map((id) => {
        const { name, icon: Icon } = getService(id);
        const face = <><Icon size={21} aria-hidden="true" />{name}</>;
        return <li key={id}>{onOpen ? <button type="button" onClick={() => onOpen(id)}>{face}</button> : <span>{face}</span>}</li>;
      })}
    </ul>
  );
}
