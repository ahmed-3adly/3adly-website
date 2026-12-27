import type { Product } from "./catalog";
import { Price } from "./Price";
import { ProductArt } from "./ProductArt";
import { QuantityStepper } from "./QuantityStepper";
import type { GrosyState } from "./useGrosy";

export function ProductRow({ product, grosy }: { product: Product; grosy: GrosyState }) {
  const { copy, lang, openProduct } = grosy;
  return (
    <li className="g-row">
      <button type="button" className="g-row-main" onClick={() => openProduct(product.id)}>
        <span className="g-art"><ProductArt name={product.art} size={42} /></span>
        <span className="g-row-text">
          <strong>{product.name[lang]}</strong>
          <span className="g-muted">{product.size[lang]}</span>
          <Price fils={product.fils} lang={lang} />
          {product.isLowStock && <span className="g-tag">{copy.lowStock}</span>}
        </span>
      </button>
      <QuantityStepper product={product} grosy={grosy} />
    </li>
  );
}
