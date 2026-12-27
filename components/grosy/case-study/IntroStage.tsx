"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { RotateCcw } from "lucide-react";

import { LogoIntro } from "../LogoIntro";

const NAMES = [{ lang: "en", name: "Grosy" }, { lang: "ar", name: "جروسي" }];

export function IntroStage() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [run, setRun] = useState(0);
  return (
    <div className="mt-16">
      <div ref={ref} className="g-intro-stage" role="img" aria-label="Logo intro in English and Arabic: the G draws itself, a leaf opens, then the name appears">
        {isInView && NAMES.map(({ lang, name }) => <div key={`${lang}-${run}`} className="grosy" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}><LogoIntro name={name} size={150} /></div>)}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
        <p className="text-fg-secondary text-[15px] leading-[1.7] max-w-[56ch]">The app opens with the logo being drawn in one stroke, the way the letter was designed. It takes under two seconds, then lifts to reveal the welcome screen.</p>
        <button type="button" onClick={() => setRun((current) => current + 1)} className="inline-flex items-center gap-2 min-h-11 px-4 border border-border-strong text-[13px] text-fg-primary cursor-pointer hover:bg-bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><RotateCcw size={14} aria-hidden="true" />Play intro</button>
      </div>
    </div>
  );
}
