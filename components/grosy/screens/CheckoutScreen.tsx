import { useState } from "react";
import { Check, LocateFixed } from "lucide-react";

import { ChoiceGroup } from "../ChoiceGroup";
import { OrderTotal } from "../OrderTotal";
import { ScreenHeader } from "../ScreenHeader";
import type { GrosyState, PayChoice, Slot } from "../useGrosy";

const KUWAIT_MOBILE = /^\d{8}$/;

export function CheckoutScreen({ grosy }: { grosy: GrosyState }) {
  const { copy, shopper, slot, setSlot, payChoice, setPayChoice, goTo } = grosy;
  const isGuest = shopper === "guest";
  const [isLocated, setIsLocated] = useState(false);
  const [mobile, setMobile] = useState("");
  const [hasTried, setHasTried] = useState(false);
  const isMobileValid = KUWAIT_MOBILE.test(mobile);
  const slots = { slotToday: copy.slotToday, slotTonight: copy.slotTonight, slotTomorrow: copy.slotTomorrow };

  function handlePlaceOrder() {
    setHasTried(true);
    if (!isGuest || (isLocated && isMobileValid)) goTo("tracking");
  }

  return (
    <>
      <ScreenHeader title={copy.checkout} backLabel={copy.back} onBack={() => goTo("cart")} />
      <div className="g-scroll">
        <section className="g-section">
          <h4>{copy.where}</h4>
          {isGuest ? (
            <>
              <button type="button" className="g-choice g-choice-wide" aria-pressed={isLocated} onClick={() => setIsLocated(true)}>
                {isLocated ? <Check size={18} aria-hidden="true" /> : <LocateFixed size={18} aria-hidden="true" />}
                {isLocated ? copy.located : copy.useLocation}
              </button>
              {hasTried && !isLocated && <p className="g-error" role="alert">{copy.locationError}</p>}
              <label className="g-field">
                <span>{copy.mobile}</span>
                <span className="g-phone" dir="ltr">
                  <span>+965</span>
                  <input type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={8} value={mobile} onChange={(event) => setMobile(event.target.value.replace(/\D/g, ""))} aria-invalid={hasTried && !isMobileValid} />
                </span>
                {hasTried && !isMobileValid ? <span className="g-error" role="alert">{copy.mobileError}</span> : <span className="g-muted">{copy.mobileHint}</span>}
              </label>
            </>
          ) : (
            <p className="g-saved"><Check size={18} aria-hidden="true" />{copy.home}</p>
          )}
        </section>
        <ChoiceGroup<Slot> label={copy.when} options={slots} value={slot} onChange={setSlot} />
        <ChoiceGroup<PayChoice> label={copy.pay} options={copy.payOptions} value={payChoice} onChange={setPayChoice} />
      </div>
      <div className="g-dock">
        <OrderTotal grosy={grosy} />
        <button type="button" className="g-button" onClick={handlePlaceOrder}>{copy.placeOrder}</button>
      </div>
    </>
  );
}
