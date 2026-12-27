import Image from "next/image";

import type { Shot } from "./content";

const WIDE_SIZES = "(max-width: 1100px) 100vw, 1052px";
const PHONE_SIZES = "(max-width: 640px) 45vw, 260px";

interface WideShotProps {
  shot: Shot;
  isPriority?: boolean;
  /** Shows the left half at double size on phones, for shots with small text. */
  isZoomedOnPhone?: boolean;
}

export function WideShot({ shot, isPriority = false, isZoomedOnPhone = false }: WideShotProps) {
  const zoom = isZoomedOnPhone ? "max-sm:aspect-[4/3] max-sm:object-cover max-sm:object-left" : "";
  return <Image {...shot} alt={shot.alt} priority={isPriority} sizes={isZoomedOnPhone ? "(max-width: 640px) 200vw, 1052px" : WIDE_SIZES} className={`w-full h-auto rounded-2xl ${zoom}`} />;
}

export function PhonePair({ shots }: { shots: [Shot, Shot] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 bg-(--ak-sun) rounded-2xl p-5 sm:p-10">
      {shots.map((shot) => (
        <Image key={shot.src} {...shot} alt={shot.alt} sizes={PHONE_SIZES} className="w-full h-auto rounded-[1.25rem] sm:rounded-[2rem] border-4 sm:border-[7px] border-(--ak-ink)" />
      ))}
    </div>
  );
}

export function CloseUp({ shot }: { shot: Shot }) {
  return (
    <div className="bg-(--ak-sun) rounded-2xl p-5 sm:p-10">
      <Image {...shot} alt={shot.alt} sizes="(max-width: 1024px) 90vw, 480px" className="w-full h-auto rounded-2xl border-4 border-(--ak-ink)" />
    </div>
  );
}
