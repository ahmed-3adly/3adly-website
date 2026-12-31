import type { CSSProperties } from "react";

import { SERVICES } from "./services";

/** Clockwise around a court of four cells, from the top left: exactly twelve places. */
const CELLS = [[1, 1], [2, 1], [3, 1], [4, 1], [4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [1, 4], [1, 3], [1, 2]];
const MIDDLE = 2.5;
const GATE: Record<string, string> = { "2-4": "left", "3-4": "right" };

/** The twelve services as buildings around one court. The person comes in through the gate. */
export function ServiceRing() {
  return (
    <div className="cp-ring" aria-hidden="true">
      <i className="cp-ring-court" />
      {SERVICES.map(({ id, icon: Icon }, index) => {
        const [column, row] = CELLS[index];
        return <span key={id} data-gate={GATE[`${column}-${row}`]} style={{ gridArea: `${row} / ${column}`, "--i": index, "--x": column - MIDDLE, "--y": row - MIDDLE } as CSSProperties}><Icon size={23} /></span>;
      })}
      <i className="cp-ring-person" />
    </div>
  );
}
