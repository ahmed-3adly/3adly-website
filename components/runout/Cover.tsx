import Image from "next/image";
import { Disc3 } from "lucide-react";

import type { Picture } from "./catalog";

const SIZE = 44;
const ICON_SIZE = 20;

/** A picture the person just chose lives only in their browser, so the server cannot resize it. */
export function isLocalPicture({ src }: Picture) {
  return src.startsWith("blob:");
}

/** Decorative here: the name of the release is always next to it. */
export function Cover({ picture }: { picture?: Picture }) {
  if (!picture) return <span className="ro-cover" data-empty><Disc3 size={ICON_SIZE} strokeWidth={1.5} aria-hidden="true" /></span>;
  return <Image className="ro-cover" src={picture.src} alt="" width={SIZE} height={SIZE} sizes={`${SIZE * 2}px`} unoptimized={isLocalPicture(picture)} />;
}
