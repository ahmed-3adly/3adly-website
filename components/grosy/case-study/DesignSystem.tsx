"use client";

import { useState } from "react";

import { getProduct, type Lang } from "../catalog";
import { ChoiceGroup } from "../ChoiceGroup";
import { ProductCard } from "../ProductCard";
import { ProductRow } from "../ProductRow";
import { GROSY_COLORS } from "../tokens";
import { type SwapChoice, useGrosy } from "../useGrosy";
import { getContrast } from "./contrast";
import { SegmentedControl } from "./SegmentedControl";

const COLORS = [
  { name: "Aubergine", hex: GROSY_COLORS.aubergine, text: GROSY_COLORS["on-dark"], use: "Actions, headers", span: "md:col-span-3" },
  { name: "Lemon", hex: GROSY_COLORS.lemon, text: GROSY_COLORS.aubergine, use: "The one thing to notice", span: "md:col-span-3" },
  { name: "Leaf", hex: GROSY_COLORS.leaf, text: GROSY_COLORS["on-dark"], use: "Done, saved", span: "md:col-span-2" },
  { name: "Tomato", hex: GROSY_COLORS.tomato, text: GROSY_COLORS["on-dark"], use: "Offers and errors", span: "md:col-span-2" },
  { name: "Shelf", hex: GROSY_COLORS.shelf, text: GROSY_COLORS.ink, use: "Background", span: "col-span-2" },
];
const TYPE = [
  { size: 25, weight: 700, en: "Full total first", ar: "الإجمالي من البداية", use: "Title 25" },
  { size: 16, weight: 700, en: "Your usual basket", ar: "سلتك المعتادة", use: "Heading 16" },
  { size: 14, weight: 400, en: "Choose your hour", ar: "اختر الساعة المناسبة", use: "Body 14" },
  { size: 12, weight: 400, en: "Only for updates about this order", ar: "لتحديثات هذا الطلب فقط", use: "Caption 12" },
];
const SPACES = [4, 8, 12, 16, 24];
const RTL_RULES = [
  { title: "Mirror", body: "Layout, the side menu, back arrows, tabs and progress." },
  { title: "Never mirror", body: "Digits, phone numbers, the logo and product pictures." },
  { title: "Prices", body: "Three decimals, always read left to right. KD sits before the number in English, د.ك after it in Arabic." },
  { title: "Type", body: "Arabic gets taller lines and no letter spacing." },
];

function ComponentBench({ lang }: { lang: Lang }) {
  const grosy = useGrosy({ lang, shopper: "guest", screen: "home", basket: { "nescafe-classic": 2 } });
  const { copy, swapChoice, setSwapChoice } = grosy;
  return (
    <div className="grosy grosy-bench" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="g-bench-column">
        <button type="button" className="g-button">{copy.checkout}</button>
        <button type="button" className="g-button g-button-lemon">{copy.start}</button>
        <button type="button" className="g-button g-button-quiet">{copy.clearSearch}</button>
      </div>
      <ul className="g-list">{["nescafe-classic", "banana"].map((id) => <ProductRow key={id} product={getProduct(id)} grosy={grosy} />)}</ul>
      <ul className="g-grid g-bench-cards">{["nutella", "lurpak"].map((id) => <ProductCard key={id} product={getProduct(id)} grosy={grosy} />)}</ul>
      <ChoiceGroup<SwapChoice> label={copy.runsOut} options={copy.swapOptions} value={swapChoice} onChange={setSwapChoice} />
      <label className="g-field">
        <span>{copy.mobile}</span>
        <span className="g-phone" dir="ltr"><span>+965</span><input type="tel" defaultValue="5000" aria-invalid /></span>
        <span className="g-error">{copy.mobileError}</span>
      </label>
    </div>
  );
}

export function DesignSystem() {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <div className="space-y-14">
      <div>
        <h3 className="text-fg-primary font-syne font-bold text-xl mb-6">Colour</h3>
        <ul className="grid grid-cols-2 md:grid-cols-6 gap-px">
          {COLORS.map(({ name, hex, text, use, span }) => (
            <li key={name} className={`${span} flex flex-col justify-between min-h-32 p-5`} style={{ background: hex, color: text }}>
              <strong className="font-syne text-xl">{name}</strong>
              <span className="text-sm leading-relaxed">{use}<br />{hex}, text {getContrast(hex, text).toFixed(1)}:1</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-fg-primary font-syne font-bold text-xl mb-3">Type</h3>
        <p className="text-fg-secondary text-copy leading-[1.6] max-w-[54ch] mb-6">Alexandria covers Arabic and Latin in one family, so both versions of the app carry the same weight and voice.</p>
        <ul className="grosy-type">
          {TYPE.map(({ size, weight, en, ar, use }) => (
            <li key={use} className="grid md:grid-cols-[7rem_1fr_1fr] items-baseline gap-x-6 gap-y-2 py-4 border-t border-border-hairline text-fg-primary" style={{ fontSize: size, fontWeight: weight }}>
              <span className="text-sm font-normal text-fg-secondary">{use}</span>
              <span>{en}</span>
              <span lang="ar" dir="rtl" className="leading-[1.6]">{ar}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-fg-primary font-syne font-bold text-xl mb-6">Spacing</h3>
        <ul className="flex flex-wrap items-end gap-8">
          {SPACES.map((space) => (
            <li key={space} className="text-sm text-fg-secondary tabular-nums"><span className="block mb-3 bg-(--g-lemon)" style={{ width: space * 2, height: space * 2 }} aria-hidden="true" />{space} px</li>
          ))}
        </ul>
        <p className="mt-4 text-fg-secondary text-sm">Shown at twice their size. Tap targets are at least 44 px.</p>
      </div>
      <details>
        <summary className="min-h-11 text-fg-primary font-syne font-bold text-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Components</summary>
        <div className="mt-4 mb-6">
          <SegmentedControl<Lang> label="Component language" value={lang} onChange={setLang} options={[{ value: "en", label: "English" }, { value: "ar", label: "العربية" }]} />
        </div>
        <ComponentBench key={lang} lang={lang} />
      </details>
      <div>
        <h3 className="text-fg-primary font-syne font-bold text-xl mb-6">Arabic and RTL rules</h3>
        <dl className="grid md:grid-cols-2 gap-x-12">
          {RTL_RULES.map(({ title, body }) => (
            <div key={title} className="py-5 border-t border-border-hairline">
              <dt className="text-fg-primary font-semibold text-copy">{title}</dt>
              <dd className="mt-1 text-fg-secondary text-copy leading-[1.6] text-pretty">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
