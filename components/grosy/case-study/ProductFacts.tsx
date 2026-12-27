import { getProduct, type Lang } from "../catalog";
import { COPY } from "../copy";
import { ProductDetails } from "../ProductDetails";
import { ProductPhoto } from "../ProductPhoto";

const SHOWN_PRODUCT = getProduct("nutella");
const LANGS: Lang[] = ["en", "ar"];
const QUESTIONS = [
  { question: "Is it a healthy choice?", answer: "Fat, saturates, sugars and salt are marked low, medium or high in words and colour, using the limits printed on packs in the UK." },
  { question: "Can my child eat it?", answer: "Allergens are named in plain words, right under the ingredient list." },
  { question: "Is it the right one?", answer: "A short description says what it is and how people use it. Size and price per kilo make two jars easy to compare." },
  { question: "Can I trust the numbers?", answer: "They come from Open Food Facts and the USDA. When a source has no value, the page shows nothing instead of a guess." },
];

export function ProductFacts() {
  return (
    <>
      <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">
        {QUESTIONS.map(({ question, answer }) => (
          <div key={question}><dt className="text-fg-primary font-syne font-bold text-lg leading-snug">{question}</dt><dd className="mt-2 text-fg-secondary text-[15px] leading-[1.7]">{answer}</dd></div>
        ))}
      </dl>
      <div className="g-facts-board">
        {LANGS.map((lang) => (
          <article key={lang} className="grosy grosy-bench" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
            <header><ProductPhoto product={SHOWN_PRODUCT} size={150} /><h4>{SHOWN_PRODUCT.name[lang]}</h4></header>
            <ProductDetails product={SHOWN_PRODUCT} copy={COPY[lang]} lang={lang} isOpen />
          </article>
        ))}
      </div>
    </>
  );
}
