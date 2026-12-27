import { useState } from "react";
import { BadgePercent, Heart, House, Languages, LayoutGrid, MessageCircle, RotateCcw, ShoppingBasket, Tags, UserRound } from "lucide-react";

import { countItems, getDiscount, PRODUCTS } from "./catalog";
import type { GrosyState } from "./useGrosy";

const OFFER_COUNT = PRODUCTS.filter((product) => getDiscount(product) > 0).length;

export function SideMenu({ grosy }: { grosy: GrosyState }) {
  const { basket, copy, favourites, isMenuOpen, lang, listing, screen, shopper, goTo, openListing, orderUsual, setIsMenuOpen, setLang, signIn } = grosy;
  const [isChatOpen, setIsChatOpen] = useState(false);
  const scope = screen === "listing" ? listing.scope : null;

  const groups = [
    {
      label: copy.shop,
      items: [
        { label: copy.homeTab, Icon: House, isCurrent: screen === "home", onClick: () => goTo("home") },
        { label: copy.departments, Icon: LayoutGrid, isCurrent: scope === "all", onClick: () => openListing({}) },
        { label: copy.brands, Icon: Tags, isCurrent: screen === "brands", onClick: () => goTo("brands") },
        { label: copy.offers, Icon: BadgePercent, count: OFFER_COUNT, isCurrent: scope === "offers", onClick: () => openListing({ scope: "offers" }) },
        { label: copy.basketTab, Icon: ShoppingBasket, count: countItems(basket), isCurrent: screen === "cart", onClick: () => goTo("cart") },
        { label: copy.favourites, Icon: Heart, count: favourites.length, isCurrent: scope === "favourites", onClick: () => openListing({ scope: "favourites" }) },
      ],
    },
    {
      label: copy.you,
      items: [
        shopper === "member"
          ? { label: copy.usualTitle, Icon: RotateCcw, onClick: () => orderUsual() }
          : { label: copy.signIn, Icon: UserRound, onClick: () => { signIn(); goTo("home"); } },
        { label: copy.otherLanguage, Icon: Languages, onClick: () => { setLang(lang === "en" ? "ar" : "en"); setIsMenuOpen(false); } },
        { label: isChatOpen ? copy.talkDone : copy.talk, Icon: MessageCircle, onClick: () => setIsChatOpen(true) },
      ],
    },
  ];

  return (
    <nav className="g-menu" aria-label={copy.menu} inert={!isMenuOpen}>
      {groups.map(({ label, items }) => (
        <section key={label}>
          <h4>{label}</h4>
          <ul>
            {items.map(({ label: name, Icon, onClick, ...item }) => (
              <li key={name}>
                <button type="button" aria-current={"isCurrent" in item && item.isCurrent ? "page" : undefined} onClick={onClick}>
                  <Icon size={20} aria-hidden="true" /><span>{name}</span>
                  {"count" in item && item.count > 0 && <b>{item.count}</b>}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
