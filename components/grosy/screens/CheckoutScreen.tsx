import { useRef, useState } from "react";
import { Banknote, Check, Clock, CreditCard, Landmark, LocateFixed, type LucideIcon, MapPin, RefreshCw, Ticket } from "lucide-react";

import { countItems, getLines } from "../catalog";
import { CheckoutSection } from "../CheckoutSection";
import { ChoiceButtons } from "../ChoiceGroup";
import { CouponField, CouponOffer } from "../CouponField";
import { getBestCoupon, getSaving, getTotals } from "../coupons";
import { OrderTotal } from "../OrderTotal";
import { Price } from "../Price";
import { ProductPhoto } from "../ProductPhoto";
import { ScreenHeader } from "../ScreenHeader";
import type { GrosyState, PayChoice, Slot, SwapChoice } from "../useGrosy";

type Section = "where" | "when" | "pay" | "swap" | "coupon";

const MOBILE_LENGTH = 8;
const COUNTRY_CODE = "+965";
const PREVIEW_COUNT = 4;
const PAY_ICONS: Record<PayChoice, LucideIcon> = { knet: Landmark, card: CreditCard, cash: Banknote };

export function CheckoutScreen({ grosy }: { grosy: GrosyState }) {
  const { basket, copy, coupon, lang, shopper, slot, setSlot, payChoice, setPayChoice, swapChoice, setSwapChoice, setCoupon, isLocated, locate, goBack, goTo } = grosy;
  const isGuest = shopper === "guest";
  const [openSection, setOpenSection] = useState<Section | null>(isGuest ? "where" : null);
  const [mobile, setMobile] = useState("");
  const [hasTried, setHasTried] = useState(false);
  const mobileInput = useRef<HTMLInputElement>(null);
  const isMobileValid = mobile.length === MOBILE_LENGTH;
  const missing = !isGuest ? null : !isLocated ? "location" : !isMobileValid ? "mobile" : null;
  const slots = { slotToday: copy.slotToday, slotTonight: copy.slotTonight, slotTomorrow: copy.slotTomorrow };
  const lines = getLines(basket);
  const saving = coupon ? getSaving(coupon, basket) : 0;

  const sectionProps = (section: Section) => ({
    isOpen: openSection === section,
    onToggle: () => setOpenSection((current) => (current === section ? null : section)),
  });

  function handlePlaceOrder() {
    if (!missing) return goTo("tracking");
    setHasTried(true);
    setOpenSection("where");
    // Waits for the section to open, because the field does not exist while it is closed.
    requestAnimationFrame(() => mobileInput.current?.focus());
  }

  return (
    <>
      <ScreenHeader title={copy.checkout} backLabel={copy.back} onBack={goBack} />
      <div className="g-scroll">
        <button type="button" className="g-order-strip" onClick={() => goTo("cart")}>
          <span>{lines.slice(0, PREVIEW_COUNT).map(({ product }) => <span key={product.id} className="g-art"><ProductPhoto product={product} size={36} /></span>)}</span>
          <strong>{copy.countItems(countItems(basket))}</strong>
          <u>{copy.edit}</u>
        </button>
        <div className="g-step-list">
          <CheckoutSection icon={MapPin} label={copy.where} value={!isGuest ? copy.home : isLocated ? copy.located : copy.addLocation} isMissing={isGuest && !isLocated} {...sectionProps("where")}>
            {isGuest ? (
              <>
                <button type="button" className="g-choice g-choice-wide" aria-pressed={isLocated} onClick={locate}>
                  {isLocated ? <Check size={18} aria-hidden="true" /> : <LocateFixed size={18} aria-hidden="true" />}
                  {isLocated ? copy.located : copy.useLocation}
                </button>
                {hasTried && !isLocated && <p className="g-error" role="alert">{copy.locationError}</p>}
                <label className="g-field">
                  <span>{copy.mobile}</span>
                  <span className="g-phone" dir="ltr">
                    <span>{COUNTRY_CODE}</span>
                    <input ref={mobileInput} type="tel" inputMode="numeric" autoComplete="tel-national" value={mobile} onChange={(event) => setMobile(toLocalMobile(event.target.value))} aria-invalid={hasTried && !isMobileValid} />
                    {isMobileValid && <Check size={20} aria-hidden="true" />}
                  </span>
                  {hasTried && !isMobileValid ? <span className="g-error" role="alert">{copy.mobileError}</span> : <span className="g-muted">{copy.mobileHint}</span>}
                </label>
              </>
            ) : <p className="g-muted">{copy.savedAddress}</p>}
          </CheckoutSection>
          <CheckoutSection icon={Clock} label={copy.when} value={copy[slot]} {...sectionProps("when")}>
            <ChoiceButtons<Slot> label={copy.when} options={slots} value={slot} onChange={(next) => { setSlot(next); setOpenSection(null); }} />
          </CheckoutSection>
          <CheckoutSection icon={PAY_ICONS[payChoice]} label={copy.pay} value={copy.payOptions[payChoice]} {...sectionProps("pay")}>
            <ChoiceButtons<PayChoice> label={copy.pay} options={copy.payOptions} value={payChoice} onChange={(next) => { setPayChoice(next); setOpenSection(null); }} />
          </CheckoutSection>
          <CheckoutSection icon={RefreshCw} label={copy.runsOut} value={copy.swapOptions[swapChoice]} {...sectionProps("swap")}>
            <ChoiceButtons<SwapChoice> label={copy.runsOut} options={copy.swapOptions} value={swapChoice} onChange={(next) => { setSwapChoice(next); setOpenSection(null); }} />
          </CheckoutSection>
          <CheckoutSection icon={Ticket} label={copy.coupon} value={saving > 0 ? <><bdi dir="ltr">{coupon}</bdi> · {copy.couponSaves} <Price fils={saving} lang={lang} /></> : copy.addCoupon} {...sectionProps("coupon")}>
            <CouponField grosy={grosy} onApplied={() => setOpenSection(null)} />
          </CheckoutSection>
        </div>
        {saving === 0 && openSection !== "coupon" && <CouponOffer code={getBestCoupon(basket)} grosy={grosy} onApply={() => setCoupon(getBestCoupon(basket))} />}
      </div>
      <div className="g-dock">
        <OrderTotal grosy={grosy} />
        <button type="button" className="g-button g-place-order" onClick={handlePlaceOrder}>
          {missing === "location" ? copy.addLocation : missing === "mobile" ? copy.addMobile : <><span>{copy.placeOrder}</span><Price fils={getTotals(basket, coupon).total} lang={lang} /></>}
        </button>
      </div>
    </>
  );
}

/** Accepts Arabic digits and a pasted number that includes the country code. */
function toLocalMobile(input: string): string {
  const digits = input.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))).replace(/\D/g, "");
  const local = digits.length > MOBILE_LENGTH ? digits.replace(/^(00)?965/, "") : digits;
  return local.slice(0, MOBILE_LENGTH);
}
