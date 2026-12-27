import type { ReactNode } from "react";
import { ChevronLeft, Menu, Search, ShoppingBasket } from "lucide-react";

import { countItems } from "./catalog";
import type { GrosyState } from "./useGrosy";

export function TopBar({ grosy, children }: { grosy: GrosyState; children: ReactNode }) {
  const { basket, copy, goTo, setIsMenuOpen, goBack, hasWayBack, screen } = grosy;
  const count = countItems(basket);
  return (
    <header className="g-topbar">
      {screen === "listing" && hasWayBack ? <button type="button" className="g-icon-button" aria-label={copy.back} onClick={goBack}><ChevronLeft size={22} className="g-flip" aria-hidden="true" /></button> : <button type="button" className="g-icon-button" aria-label={copy.menu} onClick={() => setIsMenuOpen(true)}>
        <Menu size={22} className="g-flip" aria-hidden="true" />
      </button>}
      <div className="g-topbar-title">{children}</div>
      <button type="button" className="g-icon-button" aria-label={copy.search} onClick={() => goTo("search")}><Search size={21} aria-hidden="true" /></button>
      <button type="button" className="g-icon-button g-topbar-basket" aria-label={`${copy.basket}: ${count}`} onClick={() => goTo("cart")}>
        <ShoppingBasket size={22} aria-hidden="true" />
        {count > 0 && <span>{count}</span>}
      </button>
    </header>
  );
}
