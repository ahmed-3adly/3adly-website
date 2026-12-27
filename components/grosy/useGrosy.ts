import { useState } from "react";

import { type Basket, type DepartmentId, type Lang, type ShelfId, USUAL_BASKET } from "./catalog";
import { COPY, type GrosyCopy } from "./copy";
import type { CouponCode } from "./coupons";
import { type Filters, NO_FILTERS, type Scope, type SortKey } from "./listing";

export type ScreenName = "onboarding" | "home" | "listing" | "brands" | "search" | "product" | "cart" | "checkout" | "tracking";
export type Shopper = "guest" | "member";
export type SwapChoice = keyof GrosyCopy["swapOptions"];
export type PayChoice = keyof GrosyCopy["payOptions"];
export type Slot = "slotToday" | "slotTonight" | "slotTomorrow";
export type Sheet = "filter" | "sort" | null;

export interface Listing {
  scope: Scope;
  department: DepartmentId | "all";
  shelf: ShelfId | "all";
  filters: Filters;
  sort: SortKey;
}

/** Each step keeps its own product and filters, so Back returns to exactly what was there. */
interface Step { screen: ScreenName; productId: string; listing: Listing }

const DEFAULT_LISTING: Listing = { scope: "all", department: "all", shelf: "all", filters: NO_FILTERS, sort: "popular" };

export interface GrosyStart {
  lang: Lang;
  shopper: Shopper;
  screen: ScreenName;
  basket?: Basket;
  productId?: string;
  listing?: Partial<Listing>;
  isMenuOpen?: boolean;
  sheet?: Sheet;
  coupon?: CouponCode;
}

export function useGrosy(start: GrosyStart) {
  const [lang, setLang] = useState<Lang>(start.lang);
  const [trail, setTrail] = useState<Step[]>([{
    screen: start.screen,
    productId: start.productId ?? "nescafe-classic",
    listing: { ...DEFAULT_LISTING, ...start.listing },
  }]);
  const [shopper, setShopper] = useState<Shopper>(start.shopper);
  const [basket, setBasket] = useState<Basket>(start.basket ?? {});
  const [swapChoice, setSwapChoice] = useState<SwapChoice>("swap");
  const [payChoice, setPayChoice] = useState<PayChoice>("knet");
  const [slot, setSlot] = useState<Slot>("slotToday");
  const [isMenuOpen, setIsMenuOpen] = useState(start.isMenuOpen ?? false);
  const [sheet, setSheet] = useState<Sheet>(start.sheet ?? null);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [coupon, setCoupon] = useState<CouponCode | null>(start.coupon ?? null);
  const [isLocated, setIsLocated] = useState(false);

  const step = trail[trail.length - 1];

  function goTo(screen: ScreenName, change: Partial<Step> = {}) {
    setTrail((current) => [...current, { ...current[current.length - 1], ...change, screen }]);
    setIsMenuOpen(false);
    setSheet(null);
  }

  return {
    lang,
    copy: COPY[lang],
    screen: step.screen,
    shopper,
    basket,
    productId: step.productId,
    swapChoice,
    payChoice,
    slot,
    listing: step.listing,
    isMenuOpen,
    sheet,
    favourites,
    alerts,
    isLocated,
    coupon,
    setCoupon,
    /** Lists opened from a product or a brand lead back there. Lists opened from the menu do not. */
    hasWayBack: ["product", "brands"].includes(trail[trail.length - 2]?.screen),
    goTo: (screen: ScreenName) => goTo(screen),
    goBack: () => setTrail((current) => (current.length > 1 ? current.slice(0, -1) : [{ ...current[0], screen: "home" }])),
    setLang,
    setSwapChoice,
    setPayChoice,
    setSlot,
    setIsMenuOpen,
    setSheet,
    locate: () => setIsLocated(true),
    signIn: () => setShopper("member"),
    toggleFavourite: (id: string) => setFavourites((current) => toggleItem(current, id)),
    toggleAlert: (id: string) => setAlerts((current) => toggleItem(current, id)),
    changeListing: (change: Partial<Listing>) => 
      setTrail((current) => [...current.slice(0, -1), { ...current[current.length - 1], listing: { ...current[current.length - 1].listing, ...change } }]),
    openListing: (change: Partial<Listing>) => goTo("listing", { listing: { ...DEFAULT_LISTING, ...change } }),
    openProduct: (id: string) => goTo("product", { productId: id }),
    changeQuantity: (id: string, delta: number) =>
      setBasket((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + delta) })),
    fillBasket: (ids: string[]) => {
      setBasket(Object.fromEntries(ids.map((id) => [id, 1])));
      goTo("cart");
    },
    orderUsual: (usual: Basket = USUAL_BASKET) => {
      setBasket(usual);
      goTo("cart");
    },
  };
}

export function toggleItem<T>(items: T[], item: T): T[] {
  return items.includes(item) ? items.filter((entry) => entry !== item) : [...items, item];
}

export type GrosyState = ReturnType<typeof useGrosy>;
