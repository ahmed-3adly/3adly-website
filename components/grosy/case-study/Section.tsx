import type { ReactNode } from "react";

import { SectionHeader } from "@/components/work/SectionHeader";

interface SectionProps {
  number: string;
  label: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

export function Section({ number, label, title, intro, children }: SectionProps) {
  return (
    <section>
      <SectionHeader number={number} label={label} />
      <h2 className="text-[clamp(2rem,4.5vw,3rem)] leading-[1.08] tracking-[-0.02em] text-fg-primary font-syne font-bold text-balance max-w-[20ch]">{title}</h2>
      {intro && <p className="mt-6 text-fg-secondary text-base md:text-[1.0625rem] leading-[1.7] max-w-[60ch] text-pretty">{intro}</p>}
      <div className="mt-12">{children}</div>
    </section>
  );
}
