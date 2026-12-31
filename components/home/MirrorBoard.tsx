import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { ReactNode } from "react";

import { HOME_COPY, type Language } from "./content";

const ICON = 20;
const PRICE = "1.290";
const ORDER = "482";
const FILLED = "64%";

const Bar = () => <span className="hm-bar" style={{ "--filled": FILLED } as React.CSSProperties} />;

/** What turns around in Arabic and what must not. Most mistakes in Arabic screens are one of these rows. */
const ROWS: { turns: boolean; en: ReactNode; ar: ReactNode }[] = [
  { turns: true, en: <><ArrowLeft size={ICON} />Back</>, ar: <><ArrowRight size={ICON} />رجوع</> },
  { turns: true, en: <Bar />, ar: <Bar /> },
  { turns: true, en: <>KD <b>{PRICE}</b></>, ar: <><b>{PRICE}</b> د.ك</> },
  { turns: false, en: <>Order <b>{ORDER}</b></>, ar: <>طلب <b>{ORDER}</b></> },
  { turns: false, en: <><Play size={ICON} />Play</>, ar: <><Play size={ICON} />تشغيل</> },
];

export function MirrorBoard({ language }: { language: Language }) {
  const { turns, stays } = HOME_COPY[language].mirror;

  return (
    <ul className="hm-mirror" dir="ltr">
      {ROWS.map((row, index) => (
        <li key={index} data-turns={row.turns || undefined}>
          <span className="hm-sample" lang="en">{row.en}</span>
          <span className="hm-verdict" lang={language}>{row.turns ? turns : stays}</span>
          <span className="hm-sample" lang="ar" dir="rtl">{row.ar}</span>
        </li>
      ))}
    </ul>
  );
}
