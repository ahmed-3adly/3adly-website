import type { DeliveryStatus } from "./deliveries";
import { STATUS_NAMES } from "./deliveries";

const RADIUS = 7;
/** How much of the ring is drawn, out of 100. A closed ring means the store has the release. */
const DRAWN: Record<DeliveryStatus, number> = { delivered: 100, sending: 30, refused: 72, stopped: 50, changed: 88, removed: 100 };

interface RingProps {
  status: DeliveryStatus;
  /** Only the drawing, when the name is written somewhere else. */
  isShort?: boolean;
}

export function Ring({ status, isShort }: RingProps) {
  return (
    <span className="ro-status" data-status={status}>
      <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
        <circle cx="9" cy="9" r={RADIUS} className="ro-ring-track" />
        <circle cx="9" cy="9" r={RADIUS} pathLength={100} strokeDasharray={`${DRAWN[status]} 100`} className="ro-ring-line" />
        {status === "delivered" && <circle cx="9" cy="9" r="2" className="ro-ring-hole" />}
      </svg>
      {!isShort && STATUS_NAMES[status]}
    </span>
  );
}
