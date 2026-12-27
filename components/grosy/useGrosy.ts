import { useState } from "react";

import { COPY, type GrosyCopy } from "./copy";
import { type Basket, type Lang, USUAL_BASKET } from "./catalog";

export type ScreenName = "onboarding" | "home" | "search" | "product" | "cart" | "checkout" | "tracking";
export type Shopper = "guest" | "member";
export type SwapChoice = keyof GrosyCopy["swapOptions"];
export type PayChoice = keyof GrosyCopy["payOptions"];
export type Slot = "slotToday" | "slotTonight" | "slotTomorrow";

export interface GrosyStart {
  lang: Lang;
  shopper: Shopper;
  screen: ScreenName;
  basket?: Basket;
  productId?: string;
}

export function useGrosy(start: GrosyStart) {
  const [screen, setScreen] = useState<ScreenName>(start.screen);
  const [shopper, setShopper] = useState<Shopper>(start.shopper);
  const [basket, setBasket] = useState<Basket>(start.basket ?? {});
  const [productId, setProductId] = useState(start.productId ?? "eggs");
  const [swapChoice, setSwapChoice] = useState<SwapChoice>("swap");
  const [payChoice, setPayChoice] = useState<PayChoice>("knet");
  const [slot, setSlot] = useState<Slot>("slotToday");

  return {
    lang: start.lang,
    copy: COPY[start.lang],
    screen,
    shopper,
    basket,
    productId,
    swapChoice,
    payChoice,
    slot,
    goTo: setScreen,
    setSwapChoice,
    setPayChoice,
    setSlot,
    signIn: () => setShopper("member"),
    openProduct: (id: string) => {
      setProductId(id);
      setScreen("product");
    },
    changeQuantity: (id: string, delta: number) =>
      setBasket((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + delta) })),
    orderUsual: () => {
      setBasket(USUAL_BASKET);
      setScreen("cart");
    },
  };
}

export type GrosyState = ReturnType<typeof useGrosy>;
