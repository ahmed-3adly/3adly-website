import { getProduct } from "../catalog";
import credits from "./photo-credits.json";

export function PhotoCredits() {
  return (
    <details className="text-sm leading-[1.6] text-fg-secondary">
      <summary className="min-h-11 cursor-pointer text-fg-primary focus-visible:outline-2 focus-visible:outline-accent">Image and data credits</summary>
      <p className="max-w-[58ch]">Pack photos come from Open Food Facts and Wikimedia Commons. Backgrounds were removed and packs straightened. Edited photos keep their original licence. Brand logos are the brands’ own files, taken from Wikipedia, Wikimedia Commons and brand websites; Galaxy and Tilda are shown as text because no official file was available. The fresh food photos, welcome scene, offer banners and department icons were generated with GPT Image. Nutrition, ingredients and allergens come from Open Food Facts, and from USDA FoodData Central for fresh food. Prices, sizes and stock are sample data. Brand names, logos and packs belong to their owners, who are not connected to this concept.</p>
      <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
        {credits.map(({ id, by, license, href }) => (
          <li key={id} className="py-1"><a href={href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-fg-primary">{getProduct(id).name.en}</a>, {by}, {license}</li>
        ))}
      </ul>
    </details>
  );
}
