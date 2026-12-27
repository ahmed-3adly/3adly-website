import { useState } from "react";
import { Check } from "lucide-react";

import { countItems, DELIVERY_FILS, getLines, getSubtotal, USUAL_BASKET } from "./catalog";
import { Price } from "./Price";
import { ProductPhoto } from "./ProductPhoto";
import { toggleItem, type GrosyState } from "./useGrosy";

const usualLines = getLines(USUAL_BASKET);

export function UsualBasket({ grosy }: { grosy: GrosyState }) {
  const { copy, lang, orderUsual } = grosy;
  const [skippedIds, setSkippedIds] = useState<string[]>([]);
  const basket = Object.fromEntries(Object.entries(USUAL_BASKET).filter(([id]) => !skippedIds.includes(id)));
  const itemCount = countItems(basket);
  return (
    <section className="g-usual">
      <div className="g-usual-head"><h4>{copy.usualTitle}</h4><span aria-live="polite">{copy.countItems(itemCount)}</span></div>
      <p className="g-muted">{copy.usualHint}</p>
      <ul>
        {usualLines.map(({ product, quantity }) => (
          <li key={product.id}>
            <button type="button" aria-pressed={!skippedIds.includes(product.id)} onClick={() => setSkippedIds((current) => toggleItem(current, product.id))}>
              <span className="g-usual-photo">
                <ProductPhoto product={product} size={68} />
                <i><Check size={14} strokeWidth={3} aria-hidden="true" /></i>
                {quantity > 1 && <b><bdi dir="ltr">×{quantity}</bdi></b>}
              </span>
              <span className="g-usual-name">{(product.short ?? product.name)[lang]}</span>
              <Price fils={product.fils * quantity} lang={lang} />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="g-button" disabled={itemCount === 0} onClick={() => orderUsual(basket)}>
        <span>{copy.usualAction}</span>
        <span className="g-bar-total"><Price fils={itemCount === 0 ? 0 : getSubtotal(basket) + DELIVERY_FILS} lang={lang} /><small>{copy.withDelivery}</small></span>
      </button>
    </section>
  );
}
