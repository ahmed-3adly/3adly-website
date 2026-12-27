"use client";

import { type ComponentType, type MouseEvent } from "react";

import { FilterSheet, SortSheet } from "./FilterSheet";
import { BrandsScreen } from "./screens/BrandsScreen";
import { CartScreen } from "./screens/CartScreen";
import { CheckoutScreen } from "./screens/CheckoutScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { ListingScreen } from "./screens/ListingScreen";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { ProductScreen } from "./screens/ProductScreen";
import { SearchScreen } from "./screens/SearchScreen";
import { TrackingScreen } from "./screens/TrackingScreen";
import { SideMenu } from "./SideMenu";
import { type GrosyStart, type GrosyState, type ScreenName, useGrosy } from "./useGrosy";

const SCREENS: Record<Exclude<ScreenName, "onboarding">, ComponentType<{ grosy: GrosyState }>> = {
  home: HomeScreen,
  listing: ListingScreen,
  brands: BrandsScreen,
  search: SearchScreen,
  product: ProductScreen,
  cart: CartScreen,
  checkout: CheckoutScreen,
  tracking: TrackingScreen,
};

interface GrosyPhoneProps extends GrosyStart {
  /** Set for pictures and films: the phone is drawn but takes no input. */
  stillLabel?: string;
  isFilm?: boolean;
  holdBeat?: number;
  onTap?: () => void;
  onOrderPlaced?: () => void;
}

export function GrosyPhone({ stillLabel, isFilm, holdBeat, onTap, onOrderPlaced, ...start }: GrosyPhoneProps) {
  const grosy = useGrosy(start);
  const isStill = Boolean(stillLabel);
  const { copy, screen, lang, isMenuOpen, sheet, setIsMenuOpen } = grosy;

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("button, input")) onTap?.();
  }

  const state = { ...grosy, goTo: (next: ScreenName) => { grosy.goTo(next); if (next === "tracking") onOrderPlaced?.(); } };
  const Screen = screen === "onboarding" ? null : SCREENS[screen];

  return (
    <div className="g-phone-frame" role={isStill ? "img" : "group"} aria-label={stillLabel ?? "Grosy prototype"}>
      <div className="grosy" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} data-screen={screen} data-menu={isMenuOpen ? "open" : "closed"} inert={isStill} onClickCapture={handleClick}>
        <SideMenu grosy={state} />
        <div className="g-app">
          <div className="g-app-content" inert={isMenuOpen || sheet !== null}>
            {Screen ? <Screen key={screen} grosy={state} /> : <OnboardingScreen grosy={state} isFilm={isFilm} holdBeat={holdBeat} />}
          </div>
          {sheet === "filter" && <FilterSheet grosy={state} />}
          {sheet === "sort" && <SortSheet grosy={state} />}
          {isMenuOpen && <button type="button" className="g-app-close" aria-label={copy.close} onClick={() => setIsMenuOpen(false)} />}
        </div>
      </div>
    </div>
  );
}
