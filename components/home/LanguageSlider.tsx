"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface LanguageSliderProps {
  label: string;
  english: string;
  arabic: string;
}

const PHONE = { width: 720, height: 1499, sizes: "340px", priority: true };
const MIDDLE = 50;

/** One phone, two languages: the person drags the line and the screen turns from English to Arabic. */
export function LanguageSlider({ label, english, arabic }: LanguageSliderProps) {
  const [cut, setCut] = useState(MIDDLE);
  const [isTouched, setIsTouched] = useState(false);

  const handleChange = (value: number) => {
    setIsTouched(true);
    setCut(value);
  };

  return (
    <div className="hm-slider" dir="ltr" data-touched={isTouched || undefined} style={{ "--cut": `${cut}%` } as CSSProperties}>
      <Image src="/work/grosy/home-en.webp" alt={english} {...PHONE} />
      <Image src="/work/grosy/home-ar.webp" alt={arabic} {...PHONE} className="hm-slider-over" />
      <input type="range" min={0} max={100} value={cut} aria-label={label} onPointerDown={() => setIsTouched(true)} onChange={(event) => handleChange(Number(event.target.value))} />
      <span className="hm-seam" aria-hidden="true"><MoveHorizontal size={24} /></span>
    </div>
  );
}
