import { countItems } from "./catalog";
import { getTotals } from "./coupons";
import { Price } from "./Price";
import type { GrosyState } from "./useGrosy";

export function BasketBar({ grosy }: { grosy: GrosyState }) {
  const { basket, copy, coupon, lang, goTo } = grosy;
  const count = countItems(basket);
  if (count === 0) return null;
  return (
    <div className="g-dock">
      <button type="button" className="g-button g-basket-bar" onClick={() => goTo("cart")}>
        <span className="g-count">{count}</span>
        <span>{copy.viewBasket}</span>
        <span className="g-bar-total">
          <Price fils={getTotals(basket, coupon).total} lang={lang} />
          <small>{copy.withDelivery}</small>
        </span>
      </button>
    </div>
  );
}
