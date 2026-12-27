import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import type { Lang, Product } from "./catalog";
import type { GrosyCopy } from "./copy";
import { getLevel, LEVELLED_NUTRIENTS, type Nutrition, PRODUCT_DETAILS } from "./product-details";

const NUTRIENT_ROWS: (keyof Nutrition)[] = ["kcal", "fat", "saturates", "carbs", "sugars", "protein", "salt"];

interface ProductDetailsProps { product: Product; copy: GrosyCopy; lang: Lang; /** Starts with ingredients and allergens unfolded. */ isIngredientsOpen?: boolean }

export function ProductDetails({ product, copy, lang, isIngredientsOpen }: ProductDetailsProps) {
  const { about, storage, nutrition, isDrink, ingredients, allergens, origin, source } = PRODUCT_DETAILS[product.id];
  const basis = isDrink ? copy.per100ml : copy.per100g;
  const packRows = [
    { label: copy.packSize, value: product.size[lang] },
    ...(origin ? [{ label: copy.origin, value: origin[lang] }] : []),
    ...("barcode" in source ? [{ label: copy.barcode, value: <bdi dir="ltr">{source.barcode}</bdi> }] : []),
  ];
  return (
    <div className="g-details">
      <h4>{copy.about}</h4>
      <p>{about[lang]}</p>
      {nutrition && (
        <>
          <div className="g-details-title"><h4>{copy.nutrition}</h4><span className="g-muted">{basis}</span></div>
          <ul className="g-levels">
            <li><span>{copy.nutrients.kcal}</span><strong><bdi dir="ltr">{Math.round(nutrition.kcal)}</bdi></strong><small>{copy.kcal}</small></li>
            {LEVELLED_NUTRIENTS.map((nutrient) => {
              const grams = nutrition[nutrient];
              if (grams === null) return null;
              const level = getLevel(nutrient, grams, isDrink);
              return <li key={nutrient} data-level={level}><span>{copy.nutrients[nutrient]}</span><strong><Grams value={grams} copy={copy} /></strong><small>{copy.levels[level]}</small></li>;
            })}
          </ul>
        </>
      )}
      <div className="g-folds">
        {nutrition && (
          <Fold title={copy.nutritionTable}>
            <dl className="g-table">
              {NUTRIENT_ROWS.map((nutrient) => {
                const amount = nutrition[nutrient];
                if (amount === null) return null;
                return <div key={nutrient}><dt>{copy.nutrients[nutrient]}</dt><dd>{nutrient === "kcal" ? <><bdi dir="ltr">{amount}</bdi> {copy.kcal}</> : <Grams value={amount} copy={copy} />}</dd></div>;
              })}
            </dl>
          </Fold>
        )}
        {(ingredients || allergens) && (
          <Fold title={ingredients ? copy.ingredients : copy.allergens} isOpen={isIngredientsOpen}>
            {ingredients && <p>{ingredients[lang]}</p>}
            {allergens && <p data-fact="allergens"><strong>{copy.contains}</strong> {allergens.map((allergen) => copy.allergenNames[allergen]).join(copy.listComma)}</p>}
            <p className="g-muted">{copy.checkPack}</p>
          </Fold>
        )}
        <Fold title={copy.storageTitle}><p>{copy.storage[storage]}</p></Fold>
        <Fold title={copy.packDetails}>
          <dl className="g-table">{packRows.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </Fold>
      </div>
    </div>
  );
}

function Grams({ value, copy }: { value: number; copy: GrosyCopy }) {
  return <><bdi dir="ltr">{value}</bdi> {copy.gram}</>;
}

function Fold({ title, isOpen, children }: { title: string; isOpen?: boolean; children: ReactNode }) {
  return <details open={isOpen}><summary>{title}<ChevronDown size={18} aria-hidden="true" /></summary><div>{children}</div></details>;
}
