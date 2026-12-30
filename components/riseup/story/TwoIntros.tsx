"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Image from "next/image";

const SUMMITS = [
  { year: "2021", note: "The Pyramids and “Timeless Innovation”. Remade here with a photo from the event." },
  { year: "2022", note: "Ten years of RiseUp. This is the original screen." },
] as const;
type Year = (typeof SUMMITS)[number]["year"];

const REVEAL = { duration: 0.55, ease: [0.2, 0.8, 0.2, 1] } as const;

function PyramidsIntro() {
  return (
    <>
      <Image src="/work/riseup/intro-2021.webp" width={698} height={1512} alt="" className="ru-intro-photo" />
      <svg viewBox="0 0 414 896" aria-hidden="true"><path d="M440 60 332 168l108 108M-40 520 50 630l-90 110" /></svg>
      <div className="ru-intro-text">
        <Image src="/work/riseup/logo-white.webp" width={720} height={327} alt="RiseUp Summit" />
        <p><strong>RiseUp Summit ’21</strong>Timeless Innovation</p>
      </div>
    </>
  );
}

export function TwoIntros() {
  const [year, setYear] = useState<Year>("2021");
  return (
    <MotionConfig reducedMotion="user">
      <div className="ru-intros" role="group" aria-label="App intro for each summit">
        <div className="ru-switch" role="group" aria-label="Summit">
          {SUMMITS.map((summit) => <button key={summit.year} type="button" aria-pressed={summit.year === year} onClick={() => setYear(summit.year)}>{summit.year}</button>)}
        </div>
        <div className="ru-phone ru-intro">
          <AnimatePresence initial={false}>
            <motion.div key={year} className="ru-intro-screen" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0.99 }} transition={REVEAL}>
              {year === "2021" ? <PyramidsIntro /> : <Image src="/work/riseup/intro-2022.webp" width={414} height={896} alt="The 2022 intro: the RiseUp Summit logo, “The summit of the decade” and a large “10 years” over a photo of the crowd" className="ru-intro-original" />}
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="ru-intro-note" aria-live="polite">{SUMMITS.find((summit) => summit.year === year)?.note}</p>
      </div>
    </MotionConfig>
  );
}
