"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Image from "next/image";

const SUMMITS = [
  { year: "2021", name: "RiseUp Summit ’21", theme: "Timeless Innovation", photo: "/work/riseup/intro-2021.webp", width: 698, height: 1512, hasTenYears: false, note: "The Pyramids of Giza. Remade here with a photo from the event." },
  { year: "2022", name: "RiseUp Summit ’22", theme: "The Summit of the Decade", photo: "/work/riseup/venue-hall.webp", width: 960, height: 1280, hasTenYears: true, note: "The Grand Egyptian Museum. Remade here with a photo of the museum; the original had a photo of the crowd." },
] as const;
type Summit = (typeof SUMMITS)[number];

const REVEAL = { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } as const;

function SummitIntro({ summit }: { summit: Summit }) {
  return (
    <>
      <Image src={summit.photo} width={summit.width} height={summit.height} alt="" className="ru-intro-photo" />
      <svg viewBox="0 0 414 896" aria-hidden="true"><path d="M440 60 332 168l108 108M-40 520 50 630l-90 110" /></svg>
      <div className="ru-intro-text">
        <Image src="/work/riseup/logo-white.webp" width={720} height={327} alt="RiseUp Summit" />
        <p><strong>{summit.name}</strong>{summit.theme}</p>
      </div>
      {summit.hasTenYears && <p className="ru-ten"><span>10</span>Years</p>}
    </>
  );
}

export function TwoIntros() {
  const [year, setYear] = useState<Summit["year"]>("2021");
  const active = SUMMITS.find((summit) => summit.year === year) ?? SUMMITS[0];
  return (
    <MotionConfig reducedMotion="user">
      <div className="ru-intros" role="group" aria-label="App intro for each summit">
        <div className="ru-switch" role="group" aria-label="Summit">
          {SUMMITS.map((summit) => <button key={summit.year} type="button" aria-pressed={summit.year === year} onClick={() => setYear(summit.year)}>{summit.year}</button>)}
        </div>
        <div className="ru-phone ru-intro">
          <AnimatePresence initial={false}>
            <motion.div key={year} className="ru-intro-screen" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0.99 }} transition={REVEAL}>
              <SummitIntro summit={active} />
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="ru-intro-note" aria-live="polite">{active.note}</p>
      </div>
    </MotionConfig>
  );
}
