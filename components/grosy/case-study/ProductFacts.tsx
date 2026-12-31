"use client";

import { useLayoutEffect, useRef, useState } from "react";

import type { Lang } from "../catalog";
import { COPY } from "../copy";
import { ProductDetails } from "../ProductDetails";
import { ProductSummary } from "../ProductSummary";
import { FACTS_PRODUCT } from "./content";
import { SegmentedControl } from "./SegmentedControl";

/** Each target is the part of the phone that answers the question; its number is placed next to it. */
const QUESTIONS = [
  { question: "Is it the right one?", answer: "The size, price per kilo and a short description make two jars easy to compare.", target: ".g-product-info h4" },
  { question: "Is it a healthy choice?", answer: "Fat, saturates, sugars and salt are marked low, medium or high in words and colour, using the limits printed on packs in the UK.", target: ".g-levels" },
  { question: "Can my child eat it?", answer: "Allergens are named in plain words, right under the ingredients.", target: "[data-fact=allergens]" },
  { question: "Can I trust the numbers?", answer: "They come from Open Food Facts and the USDA, and the barcode is in the pack details. When a source has no value, the page shows nothing instead of a guess.", target: ".g-folds details:last-child" },
];

export function ProductFacts() {
  const [lang, setLang] = useState<Lang>("en");
  const boardRef = useRef<HTMLDivElement>(null);
  const [tops, setTops] = useState<number[]>([]);

  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const observer = new ResizeObserver(() => setTops(getMarkerTops(board)));
    observer.observe(board);
    observer.observe(board.querySelector(".g-details") ?? board);
    return () => observer.disconnect();
  }, [lang]);

  return (
    <div className="grid-cols-[minmax(0,1fr)] grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-24 items-center">
      <div>
        <SegmentedControl<Lang> label="Product page language" value={lang} onChange={setLang} options={[{ value: "en", label: "English" }, { value: "ar", label: "العربية" }]} />
        <ol className="mt-8">
          {QUESTIONS.map(({ question, answer }, index) => (
            <li key={question} className="grid grid-cols-[auto_1fr] gap-5 py-6 border-t border-border-hairline">
              <span className="g-marker" aria-hidden="true">{index + 1}</span>
              <div className="max-w-[46ch]">
                <h3 className="text-fg-primary font-syne font-bold text-xl leading-snug">{question}</h3>
                <p className="mt-2 text-fg-secondary text-copy leading-[1.6] text-pretty">{answer}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="g-facts-board" ref={boardRef}>
        <div className="g-phone-frame">
          <div key={lang} className="grosy" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
            <ProductSummary product={FACTS_PRODUCT} copy={COPY[lang]} lang={lang} />
            <ProductDetails product={FACTS_PRODUCT} copy={COPY[lang]} lang={lang} isIngredientsOpen />
          </div>
        </div>
        {tops.map((top, index) => <span key={QUESTIONS[index].question} className="g-marker" style={{ top }} aria-hidden="true">{index + 1}</span>)}
      </div>
    </div>
  );
}

function getMarkerTops(board: HTMLElement): number[] {
  const boardTop = board.getBoundingClientRect().top;
  return QUESTIONS.map(({ target }) => {
    const box = board.querySelector(target)?.getBoundingClientRect();
    return box ? box.top + box.height / 2 - boardTop : 0;
  });
}
