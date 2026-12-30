import type { ReactNode } from "react";

import { getLineColor, type LineKey } from "./lines";

interface LineNameProps {
  line?: LineKey;
  children: ReactNode;
}

/** The same colour follows a source on every screen. */
export function LineName({ line, children }: LineNameProps) {
  return <span className="tl-line-name"><i style={{ background: getLineColor(line) }} aria-hidden="true" />{children}</span>;
}
