import { useRef } from "react";

import { BRANDS } from "../catalog";
import { BasketBar } from "../BasketBar";
import { NO_FILTERS } from "../listing";
import { ProductPhoto } from "../ProductPhoto";
import { TopBar } from "../TopBar";
import type { GrosyState } from "../useGrosy";

const LETTERS = [...new Set(BRANDS.map(({ letter }) => letter))];

export function BrandsScreen({ grosy }: { grosy: GrosyState }) {
  const { copy, openListing } = grosy;
  const list = useRef<HTMLDivElement>(null);

  function jumpTo(letter: string) {
    const target = list.current?.querySelector<HTMLElement>(`[data-letter="${letter}"]`);
    if (target) list.current?.scrollTo({ top: target.offsetTop, behavior: "smooth" });
  }

  return (
    <>
      <TopBar grosy={grosy}><strong>{copy.brands}</strong></TopBar>
      <div className="g-brands">
        <div className="g-scroll" ref={list}>
          <ul>
            {BRANDS.map(({ name, letter, product, count }) => (
              <li key={name} data-letter={letter}>
                <button type="button" onClick={() => openListing({ filters: { ...NO_FILTERS, brands: [name] } })}>
                  <span className="g-disc"><ProductPhoto product={product} size={62} /></span>
                  <bdi dir="ltr">{name}</bdi><span className="g-muted">{copy.countItems(count)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="g-index" dir="ltr" role="group" aria-label={copy.jumpTo}>
          {LETTERS.map((letter) => <button key={letter} type="button" onClick={() => jumpTo(letter)}>{letter}</button>)}
        </div>
      </div>
      <BasketBar grosy={grosy} />
    </>
  );
}
