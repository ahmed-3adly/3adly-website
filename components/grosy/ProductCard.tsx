import { Bell, BellRing, Heart } from "lucide-react";

import { getDiscount, type Product } from "./catalog";
import { Price } from "./Price";
import { ProductPhoto } from "./ProductPhoto";
import { QuantityStepper } from "./QuantityStepper";
import type { GrosyState } from "./useGrosy";

export function ProductCard({ product, grosy }: { product: Product; grosy: GrosyState }) {
  const { copy, lang, favourites, alerts, openProduct, toggleFavourite, toggleAlert } = grosy;
  const name = product.name[lang];
  const discount = getDiscount(product);
  const isFavourite = favourites.includes(product.id);
  const hasAlert = alerts.includes(product.id);
  return (
    <li className="g-card" data-out={product.isOut}>
      <button type="button" className="g-card-main" onClick={() => openProduct(product.id)}>
        <span className="g-card-photo"><ProductPhoto product={product} size="fill" /></span>
        <Price fils={product.fils} wasFils={product.wasFils} lang={lang} />
        <span className="g-card-name">{name}</span>
        <span className="g-muted">{product.size[lang]}</span>
      </button>
      {discount > 0 && <span className="g-flag"><bdi dir="ltr">-{discount}%</bdi></span>}
      {product.isLowStock && <span className="g-flag g-flag-low">{copy.lowStock}</span>}
      {product.isOut && <span className="g-flag g-flag-out">{copy.soldOut}</span>}
      <div className="g-card-actions">
        <button type="button" className="g-round" aria-pressed={isFavourite} aria-label={`${copy.favourite}: ${name}`} onClick={() => toggleFavourite(product.id)}>
          <Heart size={18} fill={isFavourite ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      </div>
      <div className="g-card-add">
        {product.isOut ? (
          <button type="button" className="g-add g-add-bell" aria-pressed={hasAlert} aria-label={`${copy.tellMe}: ${name}`} onClick={() => toggleAlert(product.id)}>
            {hasAlert ? <BellRing size={18} aria-hidden="true" /> : <Bell size={18} aria-hidden="true" />}
          </button>
        ) : <QuantityStepper product={product} grosy={grosy} />}
      </div>
    </li>
  );
}
