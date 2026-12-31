import type { ReactNode } from "react";

interface SectionProps {
  title: string;
  intro: string;
  tone?: "light" | "ink" | "now";
  /** Sits beside the text on wide screens. */
  aside?: ReactNode;
  children?: ReactNode;
}

export function Section({ title, intro, tone = "light", aside, children }: SectionProps) {
  return (
    <section className="cp-section" data-tone={tone} data-split={aside ? true : undefined}>
      <div className="cp-section-text"><h2>{title}</h2><p>{intro}</p>{aside && children}</div>
      {aside ?? children}
    </section>
  );
}
