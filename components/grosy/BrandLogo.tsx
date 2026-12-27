import Image from "next/image";

const LOGO_BOX = { width: 300, height: 200 };
/** No official logo file was available for these, so their name is set as text instead of a redrawn logo. */
const BRANDS_WITHOUT_LOGO = ["Galaxy", "Tilda"];

/** Decorative: always place it next to, or inside a control labelled with, the brand's name. */
export function BrandLogo({ brand }: { brand: string }) {
  if (BRANDS_WITHOUT_LOGO.includes(brand)) return <span className="g-logo" aria-hidden="true"><bdi dir="ltr">{brand}</bdi></span>;
  return <span className="g-logo"><Image src={`/work/grosy/brands/${toSlug(brand)}.webp`} alt="" {...LOGO_BOX} unoptimized /></span>;
}

function toSlug(brand: string): string {
  return brand.normalize("NFD").replace(/[\u0300-\u036f']/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
