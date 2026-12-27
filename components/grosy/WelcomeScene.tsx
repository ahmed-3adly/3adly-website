import type { CSSProperties } from "react";
import Image from "next/image";

import { BrandLogo } from "./BrandLogo";
import { GrosyMark } from "./GrosyMark";

const BAG = { width: 720, height: 866 };
const ITEM_PX = 240;
const STRIP_BRANDS = ["Nescafé", "Almarai", "Pepsi", "Nutella", "KDD", "Kiri", "Lipton", "Coca-Cola", "Puck", "KitKat", "Heinz", "Oreo"];

/** x is measured from the middle of the stage and y from its top, both to the item's centre. */
const ITEMS = [
  { id: "orange", x: -62, y: 66, size: 70 },
  { id: "croissant", x: 24, y: 56, size: 86 },
  { id: "avocado", x: 112, y: 92, size: 72 },
  { id: "tomato", x: -126, y: 122, size: 66 },
  { id: "cheese", x: 127, y: 176, size: 54 },
  { id: "strawberry", x: -136, y: 208, size: 58 },
  { id: "basil", x: -122, y: 48, size: 46 },
  { id: "egg", x: 92, y: 34, size: 36 },
];

export function WelcomeScene() {
  return (
    <div className="g-scene" aria-hidden="true">
      <div className="g-stage">
        {ITEMS.map(({ id, x, y, size }, index) => (
          <span key={id} className="g-flying" style={{ "--g-x": `${x}px`, "--g-y": `${y}px`, "--g-size": `${size}px`, "--g-order": index } as CSSProperties}>
            <Image src={`/work/grosy/welcome/${id}.webp`} alt="" width={ITEM_PX} height={ITEM_PX} unoptimized />
          </span>
        ))}
        <div className="g-bag">
          <Image src="/work/grosy/welcome/bag.webp" alt="" {...BAG} unoptimized />
          <GrosyMark size={74} color="var(--g-lemon)" />
        </div>
      </div>
      <div className="g-brand-strip" dir="ltr">
        <div>{[...STRIP_BRANDS, ...STRIP_BRANDS].map((brand, index) => <BrandLogo key={`${brand}-${index}`} brand={brand} />)}</div>
      </div>
    </div>
  );
}
