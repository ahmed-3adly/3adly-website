import type { ReactNode } from "react";

interface ReelProps {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}

export function Reel({ title, intro, children }: ReelProps) {
  return (
    <section className="vf-reel">
      <header><h2 className="font-syne">{title}</h2><p>{intro}</p></header>
      {children}
    </section>
  );
}
