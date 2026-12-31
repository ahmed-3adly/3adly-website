import type { ReactNode } from "react";

interface GrooveProps {
  title: string;
  intro: string;
  id?: string;
  children: ReactNode;
}

export function Groove({ title, intro, id, children }: GrooveProps) {
  return (
    <section id={id} className="ro-groove">
      <header><h2 className="font-syne">{title}</h2><p>{intro}</p></header>
      {children}
    </section>
  );
}
