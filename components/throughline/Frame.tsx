import type { ReactNode } from "react";

import { THEMES } from "./tokens";

interface FrameProps {
  label: string;
  children: ReactNode;
}

/** One product screen on its own, without the menu. */
export function Frame({ label, children }: FrameProps) {
  return <div className="tl tl-frame" style={THEMES.light} role="group" aria-label={label}>{children}</div>;
}
