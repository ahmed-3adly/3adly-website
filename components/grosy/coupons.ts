import { type Basket, DELIVERY_FILS, getSubtotal } from "./catalog";

/** Sample coupons for the concept. */
export const COUPONS = {
  GROSY10: { percent: 10, minFils: 0 },
  FREEDEL: { percent: 0, minFils: 5000 },
} as const;

export type CouponCode = keyof typeof COUPONS;
export type CouponResult = { status: "ok"; code: CouponCode } | { status: "unknown" } | { status: "short"; code: CouponCode; missingFils: number };

const PERCENT = 100;

export function checkCoupon(input: string, basket: Basket): CouponResult {
  const code = Object.keys(COUPONS).find((key) => key === input.trim().toUpperCase()) as CouponCode | undefined;
  if (!code) return { status: "unknown" };
  const missingFils = COUPONS[code].minFils - getSubtotal(basket);
  return missingFils > 0 ? { status: "short", code, missingFils } : { status: "ok", code };
}

export function getSaving(code: CouponCode, basket: Basket): number {
  if (checkCoupon(code, basket).status !== "ok") return 0;
  const { percent } = COUPONS[code];
  return percent > 0 ? Math.round((getSubtotal(basket) * percent) / PERCENT) : DELIVERY_FILS;
}

export function getBestCoupon(basket: Basket): CouponCode {
  return (Object.keys(COUPONS) as CouponCode[]).reduce((best, code) => (getSaving(code, basket) > getSaving(best, basket) ? code : best));
}

export function getTotals(basket: Basket, coupon: CouponCode | null) {
  const subtotal = getSubtotal(basket);
  const saving = coupon ? getSaving(coupon, basket) : 0;
  return { subtotal, saving, total: subtotal + DELIVERY_FILS - saving };
}
