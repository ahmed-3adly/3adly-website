import type { ReactNode } from "react";

import { getDiscount, getUnitPrice, type Lang, type Product } from "./catalog";
import type { GrosyCopy } from "./copy";
import { Price } from "./Price";
import { ProductPhoto } from "./ProductPhoto";

interface ProductSummaryProps { product: Product; copy: GrosyCopy; lang: Lang; favourite?: ReactNode; stepper?: ReactNode }

export function ProductSummary({ product, copy, lang, favourite, stepper }: ProductSummaryProps) {
  const discount = getDiscount(product);
  const unitPrice = getUnitPrice(product);
  return (
    <>
      <div className="g-product-stage">
        <ProductPhoto product={product} size={136} />
        {discount > 0 && <span className="g-flag"><bdi dir="ltr">-{discount}%</bdi></span>}
        {favourite}
      </div>
      <div className="g-product-info">
        <div>
          <h4>{product.name[lang]}</h4>
          <span className="g-muted">{product.size[lang]}{unitPrice && <> · <Price fils={unitPrice.fils} lang={lang} /> {copy.perUnit[unitPrice.unit]}</>}</span>
          {product.isLowStock && <span className="g-tag">{copy.lowStock}</span>}
        </div>
        <Price fils={product.fils} wasFils={product.wasFils} lang={lang} />
        {stepper}
      </div>
    </>
  );
}
