"use client";

import { useState } from "react";

import type { Lang } from "../catalog";
import { GrosyPhone } from "../GrosyPhone";
import type { GrosyStart } from "../useGrosy";
import { SegmentedControl } from "./SegmentedControl";

export interface PhoneStory { title: string; body: string; start: Omit<GrosyStart, "lang"> }

const LANG_NAMES: Record<Lang, string> = { en: "English", ar: "Arabic" };

/** One phone per story with a shared language switch. On small screens the stories become a row to swipe. */
export function PhoneStories({ label, stories, layout }: { label: string; stories: PhoneStory[]; layout: "beside" | "below" }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <>
      <SegmentedControl<Lang> label={`${label}: language`} value={lang} onChange={setLang} options={[{ value: "en", label: "English" }, { value: "ar", label: "العربية" }]} />
      <div className="grosy-stories" data-layout={layout} tabIndex={0} role="group" aria-label={label}>
        {stories.map(({ title, body, start }) => (
          <article key={title}>
            <GrosyPhone key={lang} lang={lang} stillLabel={`${title}, in ${LANG_NAMES[lang]}`} {...start} />
            <div>
              <h3 className="text-fg-primary font-syne font-bold text-xl leading-snug text-balance">{title}</h3>
              <p className="mt-2 text-fg-secondary text-copy leading-[1.6] text-pretty">{body}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
