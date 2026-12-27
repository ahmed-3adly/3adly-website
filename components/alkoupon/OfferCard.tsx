"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const COPY = {
  en: { store: "Your store", mark: "Logo", value: "20% off", detail: "full-price items", checked: "Checked today", countries: ["UAE", "KSA"], ask: "Show me the code", hide: "Hide", ended: "This offer has ended" },
  ar: { store: "متجرك", mark: "الشعار", value: "خصم 20%", detail: "على المنتجات بسعرها الكامل", checked: "تحققنا منه اليوم", countries: ["الإمارات", "السعودية"], ask: "عطني الكود", hide: "إخفاء", ended: "انتهى هذا العرض" },
} as const;
const SAMPLE_CODE = "SAMPLE20";

interface OfferCardProps {
  lang: keyof typeof COPY;
  hasEnded?: boolean;
}

export function OfferCard({ lang, hasEnded = false }: OfferCardProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  // Each button replaces the other, so keyboard focus has to follow the tap.
  const [hasTapped, setHasTapped] = useState(false);
  const copy = COPY[lang];

  const toggleCode = () => {
    setHasTapped(true);
    setIsRevealed(!isRevealed);
  };

  return (
    <article lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="ak-offer" data-ended={hasEnded}>
      <div className="ak-offer-head">
        <span className="ak-offer-logo">{copy.mark}</span>
        <p className="ak-offer-store">{copy.store}</p>
      </div>
      <p className="ak-offer-value">{copy.value}</p>
      <p className="ak-offer-detail">{copy.detail}</p>
      {!hasEnded && <p className="ak-offer-checked">{copy.checked}</p>}
      <ul className="ak-offer-countries">{copy.countries.map((country) => <li key={country}>{country}</li>)}</ul>
      <div className="ak-offer-slot" aria-live="polite">
        {hasEnded && <p className="ak-offer-ended">{copy.ended}</p>}
        {!hasEnded && !isRevealed && (
          <button type="button" autoFocus={hasTapped} className="ak-offer-ask" onClick={toggleCode}>
            {copy.ask}<span className="ak-offer-arrow"><ArrowRight size={22} aria-hidden="true" /></span>
          </button>
        )}
        {!hasEnded && isRevealed && (
          <div className="ak-offer-code">
            <bdi dir="ltr">{SAMPLE_CODE}</bdi>
            <button type="button" autoFocus onClick={toggleCode}>{copy.hide}</button>
          </div>
        )}
      </div>
    </article>
  );
}
