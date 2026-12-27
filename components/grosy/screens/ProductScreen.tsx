import { ChevronRight, Heart, RefreshCw, ShieldCheck, Truck } from "lucide-react";

import { BasketBar } from "../BasketBar";
import { BrandLogo } from "../BrandLogo";
import { BRANDS, DELIVERY_FILS, getDiscount, getProduct, getRelated, getUnitPrice } from "../catalog";
import { NO_FILTERS } from "../listing";
import { Price } from "../Price";
import { ProductCard } from "../ProductCard";
import { ProductDetails } from "../ProductDetails";
import { ProductPhoto } from "../ProductPhoto";
import { ProductRow } from "../ProductRow";
import { QuantityStepper } from "../QuantityStepper";
import { ScreenHeader } from "../ScreenHeader";
import type { GrosyState } from "../useGrosy";

export function ProductScreen({ grosy }: { grosy: GrosyState }) {
  const { copy, lang, productId, slot, swapChoice, favourites, goBack, openListing, toggleFavourite } = grosy;
  const product = getProduct(productId);
  const brand = BRANDS.find(({ name }) => name === product.brand);
  const discount = getDiscount(product);
  const unitPrice = getUnitPrice(product);
  const isFavourite = favourites.includes(product.id);
  return (
    <>
      <ScreenHeader title={product.name[lang]} backLabel={copy.back} onBack={goBack} />
      <div className="g-scroll" key={product.id}>
        <div className="g-product-stage">
          <ProductPhoto product={product} size={184} />
          {discount > 0 && <span className="g-flag"><bdi dir="ltr">-{discount}%</bdi></span>}
          <button type="button" className="g-round" aria-pressed={isFavourite} aria-label={`${copy.favourite}: ${product.name[lang]}`} onClick={() => toggleFavourite(product.id)}>
            <Heart size={22} fill={isFavourite ? "currentColor" : "none"} aria-hidden="true" />
          </button>
        </div>
        <div className="g-product-info">
          <div>
            <h4>{product.name[lang]}</h4>
            <span className="g-muted">{product.size[lang]}{unitPrice && <> · <Price fils={unitPrice.fils} lang={lang} /> {copy.perUnit[unitPrice.unit]}</>}</span>
            {product.isLowStock && <span className="g-tag">{copy.lowStock}</span>}
          </div>
          <Price fils={product.fils} wasFils={product.wasFils} lang={lang} />
          <QuantityStepper product={product} grosy={grosy} />
        </div>
        <ProductDetails product={product} copy={copy} lang={lang} />
        {brand && (
          <button type="button" className="g-brand-link" onClick={() => openListing({ filters: { ...NO_FILTERS, brands: [brand.name] } })}>
            <BrandLogo brand={brand.name} />
            <span><strong>{copy.moreFrom} <bdi dir="ltr">{brand.name}</bdi></strong><span className="g-muted">{copy.countItems(brand.count)}</span></span>
            <ChevronRight size={18} className="g-flip" aria-hidden="true" />
          </button>
        )}
        <dl className="g-facts">
          <div><Truck size={20} aria-hidden="true" /><dt>{copy.delivery}</dt><dd>{copy[slot]} · <Price fils={DELIVERY_FILS} lang={lang} /></dd></div>
          <div><RefreshCw size={20} aria-hidden="true" /><dt>{copy.ifRunsOut}</dt><dd>{copy.swapOptions[swapChoice]}</dd></div>
          <div><ShieldCheck size={20} aria-hidden="true" /><dt>{copy.problem}</dt><dd>{copy.refundPromise}</dd></div>
        </dl>
        {product.swapId && (
          <section className="g-section">
            <h4>{copy.swapTitle}</h4>
            <ul className="g-list"><ProductRow product={getProduct(product.swapId)} grosy={grosy} /></ul>
          </section>
        )}
        <div className="g-section-title"><h4>{copy.related}</h4></div>
        <ul className="g-rail">{getRelated(product).map((item) => <ProductCard key={item.id} product={item} grosy={grosy} />)}</ul>
      </div>
      <BasketBar grosy={grosy} />
    </>
  );
}
