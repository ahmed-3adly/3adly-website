import { type RefObject, useEffect, useRef } from "react";
import { ArrowDownWideNarrow, ListFilter, X } from "lucide-react";

import { BasketBar } from "../BasketBar";
import { DEPARTMENTS, toDinar } from "../catalog";
import { applyFilters, countFilters, getScoped, NO_FILTERS, type Scope, sortProducts } from "../listing";
import { ProductCard } from "../ProductCard";
import { TopBar } from "../TopBar";
import type { GrosyState } from "../useGrosy";

/** Keeps the selected tab in view without scrolling the case study page itself. */
function useCenteredTab(selected: string): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = ref.current;
    const tab = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !tab) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2 });
  }, [selected]);
  return ref;
}

export function ListingScreen({ grosy }: { grosy: GrosyState }) {
  const { copy, lang, favourites, listing, changeListing, setSheet } = grosy;
  const { scope, department, shelf, filters, sort } = listing;
  const departmentRow = useCenteredTab(`${department}-${lang}`);
  const shelfRow = useCenteredTab(`${department}-${shelf}-${lang}`);
  const shelves = DEPARTMENTS.find(({ id }) => id === department)?.shelves ?? [];
  const scoped = getScoped(listing, favourites);
  const products = sortProducts(applyFilters(scoped, filters), sort);
  const filterCount = countFilters(filters);
  const titles: Record<Scope, string> = { all: copy.allProducts, offers: copy.offers, favourites: copy.favourites };

  return (
    <>
      <TopBar grosy={grosy}><strong>{titles[scope]}</strong></TopBar>
      <div className="g-tabs" ref={departmentRow} role="group" aria-label={copy.departments}>
        <button type="button" aria-pressed={department === "all"} onClick={() => changeListing({ department: "all", shelf: "all", filters: NO_FILTERS })}>{copy.all}</button>
        {DEPARTMENTS.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={department === id} onClick={() => changeListing({ department: id, shelf: "all", filters: NO_FILTERS })}>{name[lang]}</button>
        ))}
      </div>
      {shelves.length > 0 && (
        <div className="g-tabs g-tabs-shelf" key={department} ref={shelfRow} role="group" aria-label={copy.shelves}>
          <button type="button" aria-pressed={shelf === "all"} onClick={() => changeListing({ shelf: "all" })}>{copy.all}</button>
          {shelves.map(({ id, name }) => (
            <button key={id} type="button" aria-pressed={shelf === id} onClick={() => changeListing({ shelf: id })}>{name[lang]}</button>
          ))}
        </div>
      )}
      <div className="g-tools">
        <span role="status">{copy.countItems(products.length)}</span>
        <button type="button" onClick={() => setSheet("filter")}><ListFilter size={17} aria-hidden="true" />{copy.filter}{filterCount > 0 && <b>{filterCount}</b>}</button>
        <button type="button" onClick={() => setSheet("sort")}><ArrowDownWideNarrow size={17} aria-hidden="true" />{copy.sort}</button>
      </div>
      <div className="g-scroll" key={`${scope}-${department}-${shelf}`}>
        {filterCount > 0 && (
          <div className="g-chips">
            {filters.brands.map((brand) => (
              <button key={brand} type="button" aria-label={`${copy.removeFilter}: ${brand}`} onClick={() => changeListing({ filters: { ...filters, brands: filters.brands.filter((item) => item !== brand) } })}><bdi dir="ltr">{brand}</bdi><X size={14} aria-hidden="true" /></button>
            ))}
            {filters.maxFils !== null && <button type="button" onClick={() => changeListing({ filters: { ...filters, maxFils: null } })}>{copy.priceUpTo} <bdi dir="ltr">{toDinar(filters.maxFils)}</bdi><X size={14} aria-hidden="true" /></button>}
            {filters.isInStockOnly && <button type="button" onClick={() => changeListing({ filters: { ...filters, isInStockOnly: false } })}>{copy.inStock}<X size={14} aria-hidden="true" /></button>}
            <button type="button" className="g-chips-clear" onClick={() => changeListing({ filters: NO_FILTERS })}>{copy.clear}</button>
          </div>
        )}
        {products.length > 0 ? (
          <ul className="g-grid">{products.map((product) => <ProductCard key={product.id} product={product} grosy={grosy} />)}</ul>
        ) : (
          <div className="g-empty">
            <strong>{scope === "favourites" ? copy.noFavourites : copy.noResults}</strong>
            <p>{scope === "favourites" ? copy.noFavouritesHint : copy.noFilterHint}</p>
            <button type="button" className="g-button g-button-quiet" onClick={() => changeListing({ scope: "all", shelf: "all", filters: NO_FILTERS })}>{copy.clearSearch}</button>
          </div>
        )}
      </div>
      <BasketBar grosy={grosy} />
    </>
  );
}
