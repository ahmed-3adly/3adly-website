import { countItems, DELIVERY_FILS, getSubtotal } from "./catalog";
import { Price } from "./Price";
import type { GrosyState } from "./useGrosy";

export function BasketBar({ grosy }: { grosy: GrosyState }) {
  const { basket, copy, lang, goTo } = grosy;
  const count = countItems(basket);
  if (count === 0) return null;
  return (
    <div className="g-dock">
      <button type="button" className="g-button g-basket-bar" onClick={() => goTo("cart")}>
        <span className="g-count">{count}</span>
        <span>{copy.viewBasket}</span>
        <span className="g-bar-total">
          <Price fils={getSubtotal(basket) + DELIVERY_FILS} lang={lang} />
          <small>{copy.withDelivery}</small>
        </span>
      </button>
    </div>
  );
}
