import type { Product } from "./catalog";
import { Price } from "./Price";
import { ProductPhoto } from "./ProductPhoto";
import { QuantityStepper } from "./QuantityStepper";
import type { GrosyState } from "./useGrosy";

export function ProductRow({ product, grosy }: { product: Product; grosy: GrosyState }) {
  const { copy, lang, openProduct } = grosy;
  return (
    <li className="g-row">
      <button type="button" className="g-row-main" onClick={() => openProduct(product.id)}>
        <span className="g-art"><ProductPhoto product={product} size={44} /></span>
        <span className="g-row-text">
          <strong>{product.name[lang]}</strong>
          <span className="g-muted">{product.size[lang]}</span>
          <Price fils={product.fils} wasFils={product.wasFils} lang={lang} />
          {product.isLowStock && <span className="g-tag">{copy.lowStock}</span>}
        </span>
      </button>
      <QuantityStepper product={product} grosy={grosy} />
    </li>
  );
}
