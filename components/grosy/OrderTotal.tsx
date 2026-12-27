import { DELIVERY_FILS, getSubtotal } from "./catalog";
import { Price } from "./Price";
import type { GrosyState } from "./useGrosy";

export function OrderTotal({ grosy }: { grosy: GrosyState }) {
  const { basket, copy, lang } = grosy;
  const subtotal = getSubtotal(basket);
  return (
    <dl className="g-total">
      <div><dt>{copy.items}</dt><dd><Price fils={subtotal} lang={lang} /></dd></div>
      <div><dt>{copy.delivery}</dt><dd><Price fils={DELIVERY_FILS} lang={lang} /></dd></div>
      <div className="g-total-final"><dt>{copy.total}</dt><dd><Price fils={subtotal + DELIVERY_FILS} lang={lang} /></dd></div>
    </dl>
  );
}
