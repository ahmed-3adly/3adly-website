import { DeskProvider } from "./DeskProvider";
import type { ViewId } from "./menu";
import { Screen } from "./Screen";

/** One product screen on its own, with its own copy of the data. */
export function Frame({ id, label }: { id: ViewId; label: string }) {
  return <div className="ro ro-frame" role="group" aria-label={label}><DeskProvider><Screen id={id} /></DeskProvider></div>;
}
