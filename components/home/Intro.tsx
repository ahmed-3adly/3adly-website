import Image from "next/image";
import Link from "next/link";

import { FEATURED_PROJECT, HOME_COPY, type Language } from "./content";
import { LanguageSlider } from "./LanguageSlider";

const PORTRAIT = { width: 944, height: 938 };
const STAGE_SIDES: Language[] = ["en", "ar"];

export function Intro({ language }: { language: Language }) {
  const { greeting, headline, lead, portraitAlt, phoneAlt, sliderLabel } = HOME_COPY[language];

  return (
    <section className="hm-wrap">
      <div className="hm-hello hm-grid">
        <div className="hm-words">
          <h1><span>{greeting}</span> <span>{headline}</span></h1>
          <p>{lead}</p>
        </div>
        <div className="hm-portrait"><Image src="/brand/portrait.svg" alt={portraitAlt} {...PORTRAIT} priority /></div>
      </div>
      {/* English stays on the left and Arabic on the right, like the logo, on both pages. */}
      <article className="hm-stage hm-grid" dir="ltr">
        {STAGE_SIDES.map((side) => (
          <div key={side} className="hm-pitch" lang={side} dir={side === "ar" ? "rtl" : "ltr"} data-second={side === language ? undefined : ""}>
            <h2>{FEATURED_PROJECT.card[side].name}</h2>
            <p>{FEATURED_PROJECT.card[side].fact}</p>
            <Link href={`/work/${FEATURED_PROJECT.slug}`} className="hm-button">{HOME_COPY[side].featuredAction}</Link>
          </div>
        ))}
        <LanguageSlider label={sliderLabel} english={phoneAlt.en} arabic={phoneAlt.ar} />
      </article>
    </section>
  );
}
