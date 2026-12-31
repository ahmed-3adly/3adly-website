import type { ReactNode } from "react";

interface ViewHeadProps {
  title: string;
  note: string;
  children?: ReactNode;
}

export function ViewHead({ title, note, children }: ViewHeadProps) {
  return <header className="ro-head"><div><h3>{title}</h3><p>{note}</p></div>{children && <div className="ro-tools">{children}</div>}</header>;
}
