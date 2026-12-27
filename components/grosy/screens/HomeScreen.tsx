import { ChevronRight, MapPin, Search } from "lucide-react";

import { BasketBar } from "../BasketBar";
import { BRANDS, DELIVERY_FILS, DEPARTMENTS, getDiscount, getLines, getProduct, getSubtotal, MAX_DISCOUNT, PRODUCTS, USUAL_BASKET } from "../catalog";
import { GrosyMark } from "../GrosyMark";
import { NO_FILTERS, sortProducts } from "../listing";
import { Price } from "../Price";
import { ProductCard } from "../ProductCard";
import { ProductPhoto } from "../ProductPhoto";
import { TopBar } from "../TopBar";
import type { GrosyState } from "../useGrosy";

const POPULAR_IDS = ["banana", "almarai-laban", "nescafe-classic", "nutella", "tomato", "kiri"];
const BUY_AGAIN_IDS = ["strawberry", "puck", "coke", "doritos-nacho", "lipton", "nutella"];
const HOME_BRANDS = ["Nescafé", "Almarai", "Pepsi", "Nutella", "Lipton", "Puck"];
const RAIL_SIZE = 6;
const offers = sortProducts(PRODUCTS.filter((product) => getDiscount(product) > 0), "discount").slice(0, RAIL_SIZE);

export function HomeScreen({ grosy }: { grosy: GrosyState }) {
  const { copy, lang, shopper, slot, goTo, openListing, orderUsual, signIn } = grosy;
  const isMember = shopper === "member";
  const banners = [
    { title: copy.bannerOffers, value: `${MAX_DISCOUNT}%`, art: ["coke", "nutella", "kelloggs"], tone: "aubergine", onClick: () => openListing({ scope: "offers" }) },
    { title: copy.bannerCoffee, art: ["nescafe-gold", "nescafe-classic", "lipton"], tone: "lilac", onClick: () => openListing({ department: "hot-drinks" }) },
    { title: copy.bannerFresh, art: ["orange", "strawberry", "banana"], tone: "lemon", onClick: () => openListing({ department: "fresh" }) },
  ];
  return (
    <>
      <TopBar grosy={grosy}><span className="g-brand"><GrosyMark size={26} color="var(--g-aubergine)" /><strong>{copy.brand}</strong></span></TopBar>
      <div className="g-scroll">
        <div className="g-address">
          <MapPin size={18} aria-hidden="true" />
          <span><strong>{isMember ? copy.home : copy.guestArea}</strong><span>{copy[slot]}</span></span>
          {!isMember && <button type="button" className="g-text-button" onClick={signIn}>{copy.signIn}</button>}
        </div>
        <button type="button" className="g-search" onClick={() => goTo("search")}><Search size={18} aria-hidden="true" />{copy.searchHint}</button>
        {isMember && (
          <section className="g-usual">
            <h4>{copy.usualTitle}</h4>
            <div className="g-usual-art">{getLines(USUAL_BASKET).map(({ product }) => <ProductPhoto key={product.id} product={product} size={52} />)}</div>
            <button type="button" className="g-button" onClick={orderUsual}>
              <span>{copy.usualAction}</span>
              <Price fils={getSubtotal(USUAL_BASKET) + DELIVERY_FILS} lang={lang} />
            </button>
          </section>
        )}
        <div className="g-banners">
          {banners.map(({ title, value, art, tone, onClick }) => (
            <button key={title} type="button" data-tone={tone} onClick={onClick}>
              <span><strong>{title}</strong>{value && <b><bdi dir="ltr">{value}</bdi></b>}<small>{copy.shopNow}<ChevronRight size={14} className="g-flip" aria-hidden="true" /></small></span>
              <span className="g-banner-art">{art.map((id) => <ProductPhoto key={id} product={getProduct(id)} size={82} />)}</span>
            </button>
          ))}
        </div>
        <SectionTitle title={copy.departments} action={copy.viewAll} onClick={() => openListing({})} />
        <ul className="g-departments">
          {DEPARTMENTS.map(({ id, name, cover }) => (
            <li key={id}><button type="button" onClick={() => openListing({ department: id })}><span className="g-disc"><ProductPhoto product={getProduct(cover)} size={58} /></span>{name[lang]}</button></li>
          ))}
        </ul>
        <SectionTitle title={copy.offers} action={copy.viewAll} onClick={() => openListing({ scope: "offers" })} />
        <ul className="g-rail">{offers.map((product) => <ProductCard key={product.id} product={product} grosy={grosy} />)}</ul>
        <SectionTitle title={copy.brands} action={copy.viewAll} onClick={() => goTo("brands")} />
        <ul className="g-departments g-home-brands">
          {BRANDS.filter(({ name }) => HOME_BRANDS.includes(name)).map(({ name, product }) => (
            <li key={name}><button type="button" onClick={() => openListing({ filters: { ...NO_FILTERS, brands: [name] } })}><span className="g-disc"><ProductPhoto product={product} size={58} /></span><bdi dir="ltr">{name}</bdi></button></li>
          ))}
        </ul>
        <SectionTitle title={isMember ? copy.buyAgain : copy.popular} />
        <ul className="g-grid">{(isMember ? BUY_AGAIN_IDS : POPULAR_IDS).map((id) => <ProductCard key={id} product={getProduct(id)} grosy={grosy} />)}</ul>
      </div>
      <BasketBar grosy={grosy} />
    </>
  );
}

function SectionTitle({ title, action, onClick }: { title: string; action?: string; onClick?: () => void }) {
  return (
    <div className="g-section-title">
      <h4>{title}</h4>
      {action && <button type="button" aria-label={`${action}: ${title}`} onClick={onClick}>{action}<ChevronRight size={16} className="g-flip" aria-hidden="true" /></button>}
    </div>
  );
}
