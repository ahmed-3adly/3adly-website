import Image from "next/image";

import type { Product } from "./catalog";

const PHOTO_PX = 440;

export function ProductPhoto({ product, size }: { product: Pick<Product, "id">; size: number | "fill" }) {
  const style = size === "fill" ? { width: "100%", height: "100%" } : { width: size, height: size };
  // The files are already small WebP cut-outs, so the image optimiser would add cost without a gain.
  return <Image src={`/work/grosy/products/${product.id}.webp`} alt="" width={PHOTO_PX} height={PHOTO_PX} unoptimized className="g-photo" style={style} />;
}
