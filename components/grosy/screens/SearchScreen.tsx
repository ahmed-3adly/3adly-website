import { useState } from "react";
import { ChevronLeft } from "lucide-react";

import { BasketBar } from "../BasketBar";
import { searchProducts } from "../catalog";
import { ProductRow } from "../ProductRow";
import type { GrosyState } from "../useGrosy";

export function SearchScreen({ grosy, initialQuery = "" }: { grosy: GrosyState; initialQuery?: string }) {
  const { copy, goTo } = grosy;
  const [query, setQuery] = useState(initialQuery);
  const results = searchProducts(query);
  return (
    <>
      <header className="g-header">
        <button type="button" className="g-icon-button" onClick={() => goTo("home")} aria-label={copy.back}>
          <ChevronLeft size={22} className="g-flip" aria-hidden="true" />
        </button>
        <input className="g-input" type="text" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.search} aria-label={copy.search} />
      </header>
      <div className="g-scroll">
        {results.length > 0 ? (
          <section className="g-section">
            <h4>{copy.results} ({results.length})</h4>
            <ul className="g-list">{results.map((product) => <ProductRow key={product.id} product={product} grosy={grosy} />)}</ul>
          </section>
        ) : (
          <div className="g-empty">
            <strong>{copy.noResults}</strong>
            <p>{copy.noResultsHint}</p>
            <button type="button" className="g-button g-button-quiet" onClick={() => setQuery("")}>{copy.clearSearch}</button>
          </div>
        )}
      </div>
      <BasketBar grosy={grosy} />
    </>
  );
}
