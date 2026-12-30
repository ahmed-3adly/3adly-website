import { formatCount } from "./money";
import { getStatusLabel, type Status } from "./StatusMark";

interface StatusBarProps {
  parts: { status: Status; count: number }[];
}

export function StatusBar({ parts }: StatusBarProps) {
  return (
    <div>
      <div className="tl-statusbar" aria-hidden="true">
        {parts.map(({ status, count }) => <span key={status} data-status={status} style={{ flexGrow: count }} />)}
      </div>
      <dl className="tl-statuskey">
        {parts.map(({ status, count }) => (
          <div key={status} data-status={status}><dt>{getStatusLabel(status)}</dt><dd>{formatCount(count)}</dd></div>
        ))}
      </dl>
    </div>
  );
}
