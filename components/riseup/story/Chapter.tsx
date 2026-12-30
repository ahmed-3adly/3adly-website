import type { ReactNode } from "react";

import type { StageId } from "../sessions";

interface ChapterProps {
  stage: StageId;
  name: string;
  kind: string;
  title: string;
  intro: string;
  /** Sits beside the text on wide screens. */
  aside?: ReactNode;
  children?: ReactNode;
}

/** Each chapter is a session card from the app, made large. */
export function Chapter({ stage, name, kind, title, intro, aside, children }: ChapterProps) {
  return (
    <section className="ru-chapter" data-stage={stage}>
      <p className="ru-band"><strong>{name}</strong><span>{kind}</span></p>
      <div className="ru-chapter-body" data-split={Boolean(aside)}>
        <div className="ru-chapter-text">
          <h2>{title}</h2>
          <p>{intro}</p>
          {aside && children}
        </div>
        {aside ?? children}
      </div>
    </section>
  );
}
