"use client";

import { type ComponentType, type MouseEvent } from "react";

import { CartScreen } from "./screens/CartScreen";
import { CheckoutScreen } from "./screens/CheckoutScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { ProductScreen } from "./screens/ProductScreen";
import { SearchScreen } from "./screens/SearchScreen";
import { TrackingScreen } from "./screens/TrackingScreen";
import { type GrosyStart, type GrosyState, type ScreenName, useGrosy } from "./useGrosy";

const SCREENS: Record<Exclude<ScreenName, "onboarding">, ComponentType<{ grosy: GrosyState }>> = {
  home: HomeScreen,
  search: SearchScreen,
  product: ProductScreen,
  cart: CartScreen,
  checkout: CheckoutScreen,
  tracking: TrackingScreen,
};

interface GrosyPhoneProps extends GrosyStart {
  /** Set for gallery images: the phone is drawn but takes no input. */
  stillLabel?: string;
  onTap?: () => void;
  onOrderPlaced?: () => void;
}

export function GrosyPhone({ stillLabel, onTap, onOrderPlaced, ...start }: GrosyPhoneProps) {
  const grosy = useGrosy(start);
  const isStill = Boolean(stillLabel);
  const { screen, lang } = grosy;

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("button, input")) onTap?.();
  }

  const state = { ...grosy, goTo: (next: ScreenName) => { grosy.goTo(next); if (next === "tracking") onOrderPlaced?.(); } };
  const Screen = screen === "onboarding" ? null : SCREENS[screen];

  return (
    <div className="g-phone-frame" role={isStill ? "img" : "group"} aria-label={stillLabel ?? "Grosy prototype"}>
      <div className="grosy" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} data-screen={screen} inert={isStill} onClickCapture={handleClick}>
        {Screen ? <Screen key={screen} grosy={state} /> : <OnboardingScreen grosy={state} isStill={isStill} />}
      </div>
    </div>
  );
}
