import Image from "next/image";
import Link from "next/link";

import { HOME_COPY, LISTED_PROJECTS, SCREEN_FIELDS, type Language } from "./content";

const PICTURE = { width: 1600, height: 1200 };

export function WorkGrid({ language }: { language: Language }) {
  const { workTitle, workNote } = HOME_COPY[language];

  return (
    <section id="work" className="hm-wrap hm-work">
      <h2>{workTitle}</h2>
      {workNote && <p className="hm-note">{workNote}</p>}
      <ul className="hm-grid">
        {LISTED_PROJECTS.map(({ slug, thumbnail, card }) => {
          const { name, fact, time } = card[language];
          const field = SCREEN_FIELDS[slug];
          return (
            <li key={slug}>
              <Link href={`/work/${slug}`}>
                <span className="hm-cover" data-screen={field ? "" : undefined} style={{ backgroundColor: field }}>
                  <Image src={thumbnail} alt="" {...PICTURE} sizes="(max-width: 700px) 100vw, (max-width: 1080px) 60vw, 780px" />
                </span>
                <div className="hm-caption">
                  <h3><bdi>{name}</bdi></h3>
                  <span className="hm-time">{time}</span>
                </div>
                <p>{fact}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
