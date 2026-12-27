import type { ReactNode } from "react";
import { X } from "lucide-react";

import { getProduct, PRODUCTS, toDinar } from "./catalog";
import { applyFilters, getScoped, NO_FILTERS, PRICE_CAPS, type SortKey } from "./listing";
import { ProductPhoto } from "./ProductPhoto";
import { type GrosyState, toggleItem } from "./useGrosy";

function BottomSheet({ title, grosy, children }: { title: string; grosy: GrosyState; children: ReactNode }) {
  const { copy, setSheet } = grosy;
  return (
    <div className="g-sheet-layer">
      <button type="button" className="g-sheet-scrim" aria-label={copy.close} onClick={() => setSheet(null)} />
      <section className="g-sheet" role="dialog" aria-label={title}>
        <header><h4>{title}</h4><button type="button" className="g-icon-button" aria-label={copy.close} onClick={() => setSheet(null)}><X size={20} aria-hidden="true" /></button></header>
        {children}
      </section>
    </div>
  );
}

export function FilterSheet({ grosy }: { grosy: GrosyState }) {
  const { copy, favourites, listing, changeListing, setSheet } = grosy;
  const { filters } = listing;
  const scoped = getScoped(listing, favourites);
  const brands = [...new Set(scoped.flatMap((product) => product.brand ?? []))];
  const setFilters = (change: Partial<typeof filters>) => changeListing({ filters: { ...filters, ...change } });
  const resultCount = applyFilters(scoped, filters).length;
  return (
    <BottomSheet title={copy.filter} grosy={grosy}>
      <div className="g-sheet-body">
        {brands.length > 0 && (
          <>
            <h5>{copy.brands}</h5>
            <div className="g-brand-picks">
              {brands.map((brand) => (
                <button key={brand} type="button" aria-pressed={filters.brands.includes(brand)} onClick={() => setFilters({ brands: toggleItem(filters.brands, brand) })}>
                  <span><ProductPhoto product={getBrandProduct(brand)} size={44} /></span>
                  <bdi dir="ltr">{brand}</bdi>
                </button>
              ))}
            </div>
          </>
        )}
        <h5>{copy.priceUpTo}</h5>
        <div className="g-choices">
          {PRICE_CAPS.map((cap) => (
            <button key={cap} type="button" className="g-choice" aria-pressed={filters.maxFils === cap} onClick={() => setFilters({ maxFils: filters.maxFils === cap ? null : cap })}>
              <bdi dir="ltr">{toDinar(cap)}</bdi>
            </button>
          ))}
        </div>
        <button type="button" className="g-switch" role="switch" aria-checked={filters.isInStockOnly} onClick={() => setFilters({ isInStockOnly: !filters.isInStockOnly })}>
          <span>{copy.inStock}</span><i aria-hidden="true" />
        </button>
      </div>
      <footer>
        <button type="button" className="g-button g-button-quiet" onClick={() => changeListing({ filters: NO_FILTERS })}>{copy.clear}</button>
        <button type="button" className="g-button" disabled={resultCount === 0} onClick={() => setSheet(null)}>{copy.show} ({resultCount})</button>
      </footer>
    </BottomSheet>
  );
}

export function SortSheet({ grosy }: { grosy: GrosyState }) {
  const { copy, listing, changeListing, setSheet } = grosy;
  return (
    <BottomSheet title={copy.sort} grosy={grosy}>
      <div className="g-sheet-body g-sort">
        {(Object.keys(copy.sortOptions) as SortKey[]).map((key) => (
          <button key={key} type="button" aria-pressed={listing.sort === key} onClick={() => { changeListing({ sort: key }); setSheet(null); }}>{copy.sortOptions[key]}<i aria-hidden="true" /></button>
        ))}
      </div>
    </BottomSheet>
  );
}

function getBrandProduct(brand: string) {
  return getProduct(PRODUCTS.find((product) => product.brand === brand)?.id ?? "");
}
