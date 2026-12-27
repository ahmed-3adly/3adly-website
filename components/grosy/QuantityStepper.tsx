import { Minus, Plus } from "lucide-react";

import type { Product } from "./catalog";
import type { GrosyState } from "./useGrosy";

export function QuantityStepper({ product, grosy }: { product: Product; grosy: GrosyState }) {
  const { copy, lang, basket, changeQuantity } = grosy;
  const quantity = basket[product.id] ?? 0;
  const name = product.name[lang];

  if (quantity === 0) {
    return (
      <button type="button" className="g-add" onClick={() => changeQuantity(product.id, 1)} aria-label={`${copy.add}: ${name}`}>
        <Plus size={20} aria-hidden="true" />
      </button>
    );
  }
  return (
    <div className="g-stepper">
      <button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label={`${copy.remove}: ${name}`}>
        <Minus size={16} aria-hidden="true" />
      </button>
      <span aria-live="polite">{quantity}</span>
      <button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label={`${copy.addMore}: ${name}`}>
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
