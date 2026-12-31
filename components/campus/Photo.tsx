import type { ReactNode } from "react";
import Image from "next/image";

interface PhotoProps {
  src?: string;
  /** Shown while there is no photo. */
  children: ReactNode;
  shape?: "wide";
}

const WIDTH = 640;
const HEIGHT = 480;

/** The name next to the photo already says what it shows, so the photo stays silent for screen readers. */
export function Photo({ src, children, shape }: PhotoProps) {
  if (!src) return <span className="cp-photo" data-shape={shape} aria-hidden="true">{children}</span>;
  return <Image className="cp-photo" data-shape={shape} src={src} alt="" width={WIDTH} height={HEIGHT} />;
}
