import { type FormEvent, useState } from "react";
import { BadgePercent } from "lucide-react";

import { checkCoupon, type CouponCode, type CouponResult, getBestCoupon, getSaving } from "./coupons";
import { Price } from "./Price";
import type { GrosyState } from "./useGrosy";

export function CouponField({ grosy, onApplied }: { grosy: GrosyState; onApplied: () => void }) {
  const { basket, copy, coupon, lang, setCoupon } = grosy;
  const [code, setCode] = useState("");
  const [result, setResult] = useState<CouponResult | null>(null);
  const best = getBestCoupon(basket);
  const hasProblem = result !== null && result.status !== "ok";

  function apply(input: string) {
    const next = checkCoupon(input, basket);
    setResult(next);
    if (next.status !== "ok") return;
    setCoupon(next.code);
    onApplied();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    apply(code);
  }

  return (
    <form className="g-coupon" onSubmit={handleSubmit} noValidate>
      {coupon !== best && <CouponOffer code={best} grosy={grosy} onApply={() => apply(best)} />}
      <label className="g-field">
        <span>{copy.couponCode}</span>
        <span className="g-coupon-entry">
          <input className="g-input" dir="ltr" autoCapitalize="characters" autoComplete="off" spellCheck={false} value={code} onChange={(event) => { setCode(event.target.value.toUpperCase()); setResult(null); }} aria-invalid={hasProblem} />
          <button type="submit" className="g-choice" disabled={code.trim() === ""}>{copy.apply}</button>
        </span>
      </label>
      {result?.status === "unknown" && <p className="g-error" role="alert">{copy.couponUnknown}</p>}
      {result?.status === "short" && <p className="g-error" role="alert">{copy.couponShort} <Price fils={result.missingFils} lang={lang} /></p>}
      {coupon && <button type="button" className="g-text-button" onClick={() => { setCoupon(null); setResult(null); }}>{copy.removeCoupon} <bdi dir="ltr">{coupon}</bdi></button>}
    </form>
  );
}

export function CouponOffer({ code, grosy, onApply }: { code: CouponCode; grosy: GrosyState; onApply: () => void }) {
  const { basket, copy, lang } = grosy;
  return (
    <div className="g-coupon-offer">
      <BadgePercent size={22} aria-hidden="true" />
      <span><strong>{copy.couponSaves} <Price fils={getSaving(code, basket)} lang={lang} /></strong><bdi dir="ltr">{code}</bdi></span>
      <button type="button" onClick={onApply} aria-label={`${copy.apply} ${code}`}>{copy.apply}</button>
    </div>
  );
}
