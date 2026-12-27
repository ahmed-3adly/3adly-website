import { DELIVERY_FILS } from "./catalog";
import { getTotals } from "./coupons";
import { Price } from "./Price";
import type { GrosyState } from "./useGrosy";

export function OrderTotal({ grosy }: { grosy: GrosyState }) {
  const { basket, copy, coupon, lang } = grosy;
  const { subtotal, saving, total } = getTotals(basket, coupon);
  return (
    <dl className="g-total">
      <div><dt>{copy.items}</dt><dd><Price fils={subtotal} lang={lang} /></dd></div>
      <div><dt>{copy.delivery}</dt><dd><Price fils={DELIVERY_FILS} lang={lang} /></dd></div>
      {saving > 0 && <div className="g-total-saving"><dt>{copy.coupon} <bdi dir="ltr">{coupon}</bdi></dt><dd><bdi dir="ltr">−</bdi> <Price fils={saving} lang={lang} /></dd></div>}
      <div className="g-total-final"><dt>{copy.total}</dt><dd><Price fils={total} lang={lang} /></dd></div>
    </dl>
  );
}
