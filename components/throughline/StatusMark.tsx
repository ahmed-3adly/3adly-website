import type { ReactNode } from "react";

const STATUSES = {
  matched: { label: "Matched", shape: "full" },
  review: { label: "In review", shape: "empty" },
  partial: { label: "Partially matched", shape: "half" },
  exception: { label: "Exception", shape: "cross" },
  unreconciled: { label: "Unreconciled", shape: "broken" },
  active: { label: "Active", shape: "full" },
  inactive: { label: "Inactive", shape: "empty" },
  attention: { label: "Sign in again", shape: "cross" },
  invited: { label: "Invited", shape: "half" },
  waiting: { label: "Not run yet", shape: "broken" },
} as const;

export type Status = keyof typeof STATUSES;
type Shape = (typeof STATUSES)[Status]["shape"];

export const getStatusLabel = (status: Status) => STATUSES[status].label;

const SHAPES: Record<Shape, ReactNode> = {
  full: <circle cx="8" cy="8" r="6" fill="currentColor" />,
  empty: <circle cx="8" cy="8" r="5" />,
  half: <><circle cx="8" cy="8" r="5" /><path d="M8 3a5 5 0 0 1 0 10z" fill="currentColor" /></>,
  cross: <path d="m3.5 3.5 9 9m0-9-9 9" />,
  broken: <circle cx="8" cy="8" r="5" strokeDasharray="4 3.85" />,
};

/** A state of the record, never an action. The stop shape carries it, so colour is not needed. */
export function StatusMark({ status }: { status: Status }) {
  const { label, shape } = STATUSES[status];
  return (
    <span className="tl-status" data-shape={shape}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">{SHAPES[shape]}</svg>
      {label}
    </span>
  );
}
