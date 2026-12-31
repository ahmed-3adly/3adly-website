import type { ReactNode } from "react";

import { SectionHeader } from "@/components/work/SectionHeader";

interface SectionProps {
  id?: string;
  number: string;
  label: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

export function Section({ id, number, label, title, intro, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-28">
      <SectionHeader number={number} label={label} />
      <h2 className="text-[clamp(2rem,4.5vw,3rem)] leading-[1.08] tracking-[-0.02em] text-fg-primary font-syne font-semibold text-balance max-w-[20ch]">{title}</h2>
      {intro && <p className="mt-6 text-fg-secondary text-copy leading-[1.6] max-w-[54ch] text-pretty">{intro}</p>}
      <div className="mt-12">{children}</div>
    </section>
  );
}
