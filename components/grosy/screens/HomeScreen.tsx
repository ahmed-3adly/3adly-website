import { MapPin, Search } from "lucide-react";

import { BasketBar } from "../BasketBar";
import { DELIVERY_FILS, getLines, getProduct, getSubtotal, USUAL_BASKET } from "../catalog";
import { Price } from "../Price";
import { ProductArt } from "../ProductArt";
import { ProductRow } from "../ProductRow";
import type { GrosyState } from "../useGrosy";

const POPULAR_IDS = ["tomato", "milk", "eggs", "bread", "banana", "dates"];
const BUY_AGAIN_IDS = ["banana", "coffee", "cucumber", "eggs"];

export function HomeScreen({ grosy }: { grosy: GrosyState }) {
  const { copy, lang, shopper, slot, goTo, orderUsual, signIn } = grosy;
  const isMember = shopper === "member";
  const productIds = isMember ? BUY_AGAIN_IDS : POPULAR_IDS;
  return (
    <>
      <div className="g-scroll">
        <div className="g-home-top">
          <div className="g-address">
            <MapPin size={18} aria-hidden="true" />
            <span><strong>{isMember ? copy.home : copy.guestArea}</strong><span>{copy[slot]}</span></span>
            {!isMember && <button type="button" className="g-text-button" onClick={signIn}>{copy.signIn}</button>}
          </div>
          <button type="button" className="g-search" onClick={() => goTo("search")}>
            <Search size={18} aria-hidden="true" />{copy.search}
          </button>
        </div>
        {isMember && (
          <section className="g-usual">
            <h4>{copy.usualTitle}</h4>
            <div className="g-usual-art">{getLines(USUAL_BASKET).map(({ product }) => <ProductArt key={product.id} name={product.art} size={46} />)}</div>
            <button type="button" className="g-button" onClick={orderUsual}>
              <span>{copy.usualAction}</span>
              <Price fils={getSubtotal(USUAL_BASKET) + DELIVERY_FILS} lang={lang} />
            </button>
          </section>
        )}
        <section className="g-section">
          <h4>{isMember ? copy.buyAgain : copy.popular}</h4>
          <ul className="g-list">{productIds.map((id) => <ProductRow key={id} product={getProduct(id)} grosy={grosy} />)}</ul>
        </section>
      </div>
      <BasketBar grosy={grosy} />
    </>
  );
}
