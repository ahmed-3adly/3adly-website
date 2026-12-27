import { BasketBar } from "../BasketBar";
import { getProduct } from "../catalog";
import { Price } from "../Price";
import { ProductArt } from "../ProductArt";
import { ProductRow } from "../ProductRow";
import { QuantityStepper } from "../QuantityStepper";
import { ScreenHeader } from "../ScreenHeader";
import type { GrosyState } from "../useGrosy";

export function ProductScreen({ grosy }: { grosy: GrosyState }) {
  const { copy, lang, productId, goTo } = grosy;
  const product = getProduct(productId);
  return (
    <>
      <ScreenHeader title={product.name[lang]} backLabel={copy.back} onBack={() => goTo("home")} />
      <div className="g-scroll">
        <div className="g-product-stage"><ProductArt name={product.art} size={180} /></div>
        <div className="g-product-info">
          <div>
            <h4>{product.name[lang]}</h4>
            <span className="g-muted">{product.size[lang]}</span>
            {product.isLowStock && <span className="g-tag">{copy.lowStock}</span>}
          </div>
          <Price fils={product.fils} lang={lang} />
          <QuantityStepper product={product} grosy={grosy} />
        </div>
        {product.swapId && (
          <section className="g-section">
            <h4>{copy.swapTitle}</h4>
            <ul className="g-list"><ProductRow product={getProduct(product.swapId)} grosy={grosy} /></ul>
          </section>
        )}
      </div>
      <BasketBar grosy={grosy} />
    </>
  );
}
