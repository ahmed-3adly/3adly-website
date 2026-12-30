import type { ReactNode } from "react";

interface StopProps {
  id?: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

/** The page is a route too: each section is a stop on the line. */
export function Stop({ id, title, intro, children }: StopProps) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="tl-route-text">
        <h2 className="tl-route-stop text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] tracking-[-0.025em] text-fg-primary font-syne font-bold text-balance max-w-[24ch]">{title}</h2>
        {intro && <p className="mt-5 text-fg-secondary text-xl leading-[1.55] max-w-[58ch] text-pretty">{intro}</p>}
      </div>
      <div className="tl-route-body mt-10">{children}</div>
    </section>
  );
}
