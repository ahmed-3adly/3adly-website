"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { AppIcon } from "../AppIcon";
import { DELIVERY_FILS, getLines, getProduct, getSubtotal, type Lang, USUAL_BASKET } from "../catalog";
import { Price } from "../Price";
import { ProductPhoto } from "../ProductPhoto";
import { toggleItem } from "../useGrosy";
import { SegmentedControl } from "./SegmentedControl";
import { WIDGET_COPY } from "./widget-copy";

const ORDER_STEPS = 4;
const STEPS_DONE = 2;
const soldOut = getProduct("lurpak");
const swap = getProduct(soldOut.swapId ?? "president");
const savedFils = soldOut.fils - swap.fils;

export function WidgetShowcase() {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <>
      <SegmentedControl<Lang> label="Widget language" value={lang} onChange={setLang} options={[{ value: "en", label: "English" }, { value: "ar", label: "العربية" }]} />
      <div className="grid lg:grid-cols-2 gap-x-8 gap-y-14 mt-8" key={lang}>
        <Board title="Before the shop: the usual, on the home screen" body="Shoppers notice something ran out in the kitchen, not in the app. They untick what is still there, standing in front of the fridge. Nothing is bought from the widget: it opens the basket with those items ready." lang={lang} tone="home">
          <UsualWidget lang={lang} />
        </Board>
        <Board title="During the order: one question, on the lock screen" body="Delivery progress stays in view without opening the app. If an item runs out while the order is being packed, the closest match appears with the price difference, and one tap answers it." lang={lang} tone="lock">
          <DeliveryActivity lang={lang} />
        </Board>
      </div>
    </>
  );
}

function Board({ title, body, lang, tone, children }: { title: string; body: string; lang: Lang; tone: "home" | "lock"; children: React.ReactNode }) {
  return (
    <article>
      <div className="grosy g-widget-board" data-tone={tone} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
        {tone === "lock" && <p className="g-lock-time"><span>{WIDGET_COPY[lang].day}</span><bdi dir="ltr">5:52</bdi></p>}
        {children}
      </div>
      <h3 className="mt-6 text-fg-primary font-syne font-bold text-xl leading-snug text-balance">{title}</h3>
      <p className="mt-3 text-fg-secondary text-[15px] leading-[1.7] max-w-[52ch] text-pretty">{body}</p>
    </article>
  );
}

function UsualWidget({ lang }: { lang: Lang }) {
  const copy = WIDGET_COPY[lang];
  const [skippedIds, setSkippedIds] = useState<string[]>([]);
  const [isOpened, setIsOpened] = useState(false);
  const basket = Object.fromEntries(Object.entries(USUAL_BASKET).filter(([id]) => !skippedIds.includes(id)));
  const isEmpty = Object.keys(basket).length === 0;
  return (
    <section className="g-widget">
      <header><AppIcon size={24} /><h4>{copy.usual}</h4></header>
      <ul>
        {getLines(USUAL_BASKET).map(({ product }) => (
          <li key={product.id}>
            <button type="button" aria-pressed={!skippedIds.includes(product.id)} aria-label={product.name[lang]} onClick={() => { setSkippedIds(toggleItem(skippedIds, product.id)); setIsOpened(false); }}>
              <ProductPhoto product={product} size={44} /><i><Check size={12} strokeWidth={3} aria-hidden="true" /></i>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="g-button" disabled={isEmpty} onClick={() => setIsOpened(true)}>
        {isOpened ? <span role="status">{copy.opened}</span> : <><span>{copy.review}</span><Price fils={isEmpty ? 0 : getSubtotal(basket) + DELIVERY_FILS} lang={lang} /></>}
      </button>
    </section>
  );
}

function DeliveryActivity({ lang }: { lang: Lang }) {
  const copy = WIDGET_COPY[lang];
  const [choice, setChoice] = useState<"swap" | "refund" | null>(null);
  return (
    <section className="g-widget g-widget-dark">
      <header><AppIcon size={24} /><h4>{copy.arrives}</h4><span>{copy.packing}</span></header>
      <div className="g-progress" aria-hidden="true">{Array.from({ length: ORDER_STEPS }, (_, index) => <i key={index} data-done={index < STEPS_DONE} />)}</div>
      <div className="g-swap-ask">
        <ProductPhoto product={choice === "refund" ? soldOut : swap} size={58} />
        <p aria-live="polite">
          {choice === null && <>{soldOut.brand} {copy.ranOut} <strong>{swap.name[lang]}</strong>{lang === "en" ? "?" : "؟"} <span><Price fils={savedFils} lang={lang} /> {copy.cheaper}</span></>}
          {choice === "swap" && <>{copy.swapped} <Price fils={savedFils} lang={lang} /> {copy.cheaper}.</>}
          {choice === "refund" && <>{copy.refunded} <Price fils={soldOut.fils} lang={lang} /></>}
        </p>
      </div>
      {choice === null && (
        <div className="g-swap-actions">
          <button type="button" className="g-button g-button-lemon" onClick={() => setChoice("swap")}>{copy.swap}</button>
          <button type="button" className="g-button" onClick={() => setChoice("refund")}>{copy.refund}</button>
        </div>
      )}
    </section>
  );
}
