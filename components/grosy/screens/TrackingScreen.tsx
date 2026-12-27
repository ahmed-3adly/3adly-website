import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";

import { getLines, type Product } from "../catalog";
import { Price } from "../Price";
import { ScreenHeader } from "../ScreenHeader";
import type { GrosyState } from "../useGrosy";

type HelpStep = "closed" | "item" | "refund" | "done" | "chat";
const CURRENT_STEP = 1;

export function TrackingScreen({ grosy }: { grosy: GrosyState }) {
  const { basket, copy, lang, shopper, slot, goTo, signIn } = grosy;
  const [help, setHelp] = useState<HelpStep>("closed");
  const [missing, setMissing] = useState<Product | null>(null);
  const [isSaved, setIsSaved] = useState(false);

  function handleSave() {
    signIn();
    setIsSaved(true);
  }

  return (
    <>
      <ScreenHeader title={copy.brand} backLabel={copy.back} onBack={() => goTo("home")} />
      <div className="g-scroll">
        <div className="g-arrival"><strong>{copy[slot]}</strong></div>
        <ol className="g-steps">
          {copy.steps.map((step, index) => (
            <li key={step} data-state={index < CURRENT_STEP ? "done" : index === CURRENT_STEP ? "now" : "next"} aria-current={index === CURRENT_STEP ? "step" : undefined}>
              <span>{index < CURRENT_STEP && <Check size={14} aria-hidden="true" />}</span>{step}
            </li>
          ))}
        </ol>
        {shopper === "guest" && (
          <section className="g-save">
            <h4>{copy.saveTitle}</h4>
            <p>{copy.saveBody}</p>
            <button type="button" className="g-button" onClick={handleSave}>{copy.saveAction}</button>
          </section>
        )}
        {isSaved && <p className="g-saved" role="status"><Check size={18} aria-hidden="true" />{copy.saved}</p>}
        <section className="g-section" aria-live="polite">
          <h4>{help === "item" ? copy.whichItem : help === "refund" ? copy.refundTo : help === "done" ? copy.refundDone : copy.problem}</h4>
          {help === "closed" && (
            <div className="g-choices">
              <button type="button" className="g-choice" onClick={() => setHelp("item")}>{copy.missingItem}</button>
              <button type="button" className="g-choice" onClick={() => setHelp("chat")}><MessageCircle size={16} aria-hidden="true" />{copy.talk}</button>
            </div>
          )}
          {help === "item" && (
            <div className="g-choices">
              {getLines(basket).map(({ product }) => (
                <button key={product.id} type="button" className="g-choice" onClick={() => { setMissing(product); setHelp("refund"); }}>{product.name[lang]}</button>
              ))}
            </div>
          )}
          {help === "refund" && (
            <div className="g-choices">
              <button type="button" className="g-choice" onClick={() => setHelp("done")}>{copy.refundOriginal}</button>
              <button type="button" className="g-choice" onClick={() => setHelp("done")}>{copy.refundCredit}</button>
            </div>
          )}
          {help === "done" && missing && <p className="g-saved"><Check size={18} aria-hidden="true" /><span>{missing.name[lang]}, <Price fils={missing.fils} lang={lang} /><br />{copy.refundHelp}</span></p>}
          {help === "chat" && <p className="g-saved"><MessageCircle size={18} aria-hidden="true" />{copy.talkDone}</p>}
        </section>
      </div>
    </>
  );
}
