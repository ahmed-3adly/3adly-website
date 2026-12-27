import { GrosyPhone } from "../GrosyPhone";
import type { GrosyStart } from "../useGrosy";

type Still = Omit<GrosyStart, "lang" | "shopper">;
interface Move { title: string; body: string; start: Still }

const MOVES: Move[] = [
  { title: "The menu slides, the shop stays", body: "Opening the menu moves the current screen aside instead of covering it. Shoppers can see where they were and tap it to go back.", start: { screen: "listing", listing: { department: "dairy" }, isMenuOpen: true } },
  { title: "Three levels on one screen", body: "Departments sit on the first row and their shelves on the second. Moving from cheese to coffee never means going back to a category page.", start: { screen: "listing", listing: { department: "hot-drinks", shelf: "coffee" } } },
  { title: "Filters that show the result", body: "The button counts matching products while you choose. If nothing matches, it switches off, so no one lands on an empty page.", start: { screen: "listing", listing: { department: "dairy", filters: { brands: ["Kiri", "Puck"], isInStockOnly: true, maxFils: 1000 } }, sheet: "filter" } },
  { title: "Brands from A to Z", body: "Some shoppers know the brand before the product. The letter index jumps straight to it, and each brand opens the same listing, already filtered.", start: { screen: "brands" } },
];

export function NavigationStudy() {
  return (
    <div className="space-y-24">
      {MOVES.map(({ title, body, start }) => (
        <article key={title} className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
          <div className="max-w-[38ch]">
            <h3 className="text-fg-primary font-syne font-bold text-2xl leading-snug text-balance">{title}</h3>
            <p className="mt-3 text-fg-secondary text-[15px] leading-[1.7] text-pretty">{body}</p>
          </div>
          <div className="grosy-pair" tabIndex={0} role="group" aria-label={`${title}, in English and Arabic`}>
            <GrosyPhone lang="en" shopper="guest" stillLabel={`${title}, in English`} {...start} />
            <GrosyPhone lang="ar" shopper="guest" stillLabel={`${title}, in Arabic`} {...start} />
          </div>
        </article>
      ))}
    </div>
  );
}
