import { useState } from "react";

import { type Basket, type DepartmentId, type Lang, type ShelfId, USUAL_BASKET } from "./catalog";
import { COPY, type GrosyCopy } from "./copy";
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
}

export function useGrosy(start: GrosyStart) {
  const [lang, setLang] = useState<Lang>(start.lang);
  const [trail, setTrail] = useState<ScreenName[]>([start.screen]);
  const [shopper, setShopper] = useState<Shopper>(start.shopper);
  const [basket, setBasket] = useState<Basket>(start.basket ?? {});
  const [productId, setProductId] = useState(start.productId ?? "nescafe-classic");
  const [swapChoice, setSwapChoice] = useState<SwapChoice>("swap");
  const [payChoice, setPayChoice] = useState<PayChoice>("knet");
  const [slot, setSlot] = useState<Slot>("slotToday");
  const [listing, setListing] = useState<Listing>({ ...DEFAULT_LISTING, ...start.listing });
  const [isMenuOpen, setIsMenuOpen] = useState(start.isMenuOpen ?? false);
  const [sheet, setSheet] = useState<Sheet>(start.sheet ?? null);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [isLocated, setIsLocated] = useState(false);

  function goTo(next: ScreenName) {
    setTrail((current) => [...current, next]);
    setIsMenuOpen(false);
    setSheet(null);
  }

  return {
    lang,
    copy: COPY[lang],
    screen: trail[trail.length - 1],
    shopper,
    basket,
    productId,
    swapChoice,
    payChoice,
    slot,
    listing,
    isMenuOpen,
    sheet,
    favourites,
    alerts,
    isLocated,
    goTo,
    goBack: () => setTrail((current) => (current.length > 1 ? current.slice(0, -1) : ["home"])),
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
    changeListing: (change: Partial<Listing>) => setListing((current) => ({ ...current, ...change })),
    openListing: (change: Partial<Listing>) => {
      setListing({ ...DEFAULT_LISTING, ...change });
      goTo("listing");
    },
    openProduct: (id: string) => {
      setProductId(id);
      goTo("product");
    },
    changeQuantity: (id: string, delta: number) =>
      setBasket((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + delta) })),
    fillBasket: (ids: string[]) => {
      setBasket(Object.fromEntries(ids.map((id) => [id, 1])));
      goTo("cart");
    },
    orderUsual: () => {
      setBasket(USUAL_BASKET);
      goTo("cart");
    },
  };
}

export function toggleItem<T>(items: T[], item: T): T[] {
  return items.includes(item) ? items.filter((entry) => entry !== item) : [...items, item];
}

export type GrosyState = ReturnType<typeof useGrosy>;
