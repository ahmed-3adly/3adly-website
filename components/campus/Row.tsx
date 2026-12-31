import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

interface RowProps {
  lead?: ReactNode;
  title: string;
  detail: string;
  end?: ReactNode;
  onOpen?: () => void;
}

/** One line in any list: what it is, one detail, and a value or an action at the end. */
export function Row({ lead, title, detail, end, onOpen }: RowProps) {
  const body = <>{lead && <span className="cp-row-lead">{lead}</span>}<span className="cp-row-text"><strong>{title}</strong><small>{detail}</small></span>{end && <span className="cp-row-end">{end}</span>}</>;
  if (!onOpen) return <li className="cp-row">{body}</li>;
  return <li><button type="button" className="cp-row" onClick={onOpen}>{body}{!end && <ChevronRight size={18} aria-hidden="true" className="cp-row-go" />}</button></li>;
}
