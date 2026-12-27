import { GrosyPhone } from "../GrosyPhone";
import { PhoneStories, type PhoneStory } from "./PhoneStories";

const MOVES: PhoneStory[] = [
  { title: "The menu slides, the shop stays", body: "Opening the menu moves the current screen aside instead of covering it. Shoppers can see where they were and tap it to go back.", start: { shopper: "guest", screen: "listing", listing: { department: "dairy" }, isMenuOpen: true } },
  { title: "Three levels on one screen", body: "Departments sit on the first row and their shelves on the second. Moving from cheese to coffee never means going back to a category page.", start: { shopper: "guest", screen: "listing", listing: { department: "hot-drinks", shelf: "coffee" } } },
  { title: "Filters that show the result", body: "The button counts matching products while you choose. If nothing matches, it switches off, so no one lands on an empty page.", start: { shopper: "guest", screen: "listing", listing: { department: "dairy", filters: { brands: ["Kiri", "Puck"], isInStockOnly: true, maxFils: 1000 } }, sheet: "filter" } },
  { title: "Brands from A to Z", body: "Some shoppers know the brand before the product. The letter index jumps straight to it, and each brand opens the same listing, already filtered.", start: { shopper: "guest", screen: "brands" } },
];

const [MENU, ...LISTING_MOVES] = MOVES;

export function NavigationStudy() {
  return (
    <div className="space-y-16">
      <article className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
        <div className="max-w-[38ch]">
          <h3 className="text-fg-primary font-syne font-bold text-2xl leading-snug text-balance">{MENU.title}</h3>
          <p className="mt-3 text-fg-secondary text-copy leading-[1.6] text-pretty">{MENU.body}</p>
        </div>
        <div className="grosy-pair" tabIndex={0} role="group" aria-label={`${MENU.title}, in English and Arabic`}>
          <GrosyPhone lang="en" stillLabel={`${MENU.title}, in English`} {...MENU.start} />
          <GrosyPhone lang="ar" stillLabel={`${MENU.title}, in Arabic`} {...MENU.start} />
        </div>
      </article>
      <PhoneStories label="Departments, filters and brands" layout="below" stories={LISTING_MOVES} />
    </div>
  );
}
