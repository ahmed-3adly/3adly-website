import type { ReactNode } from "react";

import type { ArtName } from "./catalog";

const ART: Record<ArtName, ReactNode> = {
  tomato: (
    <>
      <circle cx="37" cy="58" r="23" fill="#D9412B" />
      <circle cx="64" cy="61" r="20" fill="#EE5A3F" />
      <path d="M37 40l-9-5 8 1 1-8 3 8 9-2-8 6z" fill="#2F7D4F" />
      <path d="M64 46l-7-4 7 0 1-6 3 6 7-1-7 5z" fill="#2F7D4F" />
    </>
  ),
  cucumber: (
    <>
      <rect x="14" y="34" width="72" height="19" rx="9.5" fill="#2F7D4F" transform="rotate(-14 50 43)" />
      <rect x="16" y="55" width="70" height="19" rx="9.5" fill="var(--g-sprout)" transform="rotate(-6 50 64)" />
      <path d="M28 66l40-4M30 47l38-9" stroke="#BFE3C6" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 6" />
    </>
  ),
  banana: (
    <>
      <path d="M18 30c0 34 26 56 62 46 6-2 6-9 0-10C56 64 40 50 34 24z" fill="var(--g-lemon-deep)" />
      <path d="M30 22c2 28 22 46 54 42 6-1 7-8 1-10C64 50 52 40 46 18z" fill="var(--g-lemon)" />
      <path d="M17 32l4-18h22l5 9z" fill="#5B3A1E" />
    </>
  ),
  bread: (
    <>
      <path d="M18 42c-7-14 6-22 16-20h34c12-2 22 8 14 20v32a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z" fill="#B9692E" />
      <path d="M24 41c-6-10 3-14 11-13h30c9-1 16 5 11 13v31H24z" fill="#F3CF97" />
    </>
  ),
  milk: (
    <>
      <path d="M32 34l8-14h20l8 14v46a4 4 0 0 1-4 4H36a4 4 0 0 1-4-4z" fill="#FDFBFE" stroke="#D9CEDC" strokeWidth="1.5" />
      <path d="M40 13h20v9H40zM32 48h36v22H32z" fill="#5E3A8C" />
      <path d="M50 51c6 7 6 14 0 14s-6-7 0-14z" fill="#FDFBFE" />
    </>
  ),
  eggs: (
    <>
      {[28, 50, 72].map((x) => (
        <ellipse key={x} cx={x} cy="46" rx="11" ry="15" fill="#FFF6E8" stroke="#E2CDB0" strokeWidth="1.5" />
      ))}
      <path d="M12 50h76l-6 24a4 4 0 0 1-4 3H22a4 4 0 0 1-4-3z" fill="#8E7A96" />
      <path d="M28 50v27M50 50v27M72 50v27" stroke="#77637F" strokeWidth="2" />
    </>
  ),
  dates: (
    <>
      <path d="M12 52h76c0 18-14 30-38 30S12 70 12 52z" fill="#5E3A8C" />
      {[[27, 45], [44, 40], [62, 42], [76, 47], [36, 50], [54, 50]].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="11" ry="7" fill={y > 45 ? "#7A3B1D" : "#9A5128"} transform={`rotate(-18 ${x} ${y})`} />
      ))}
      <path d="M12 52h76l-1 6H13z" fill="#4A2A72" />
    </>
  ),
  coffee: (
    <>
      <path d="M26 24h48l5 54a5 5 0 0 1-5 6H26a5 5 0 0 1-5-6z" fill="#7A3B1D" />
      <path d="M26 24h48l1 11H25z" fill="#54260F" />
      <circle cx="50" cy="58" r="14" fill="var(--g-lemon)" />
      <path d="M43 65c-3-9 5-17 14-14 3 9-5 17-14 14zm0 0c6-3 6-10 14-14" fill="#54260F" stroke="var(--g-lemon)" strokeWidth="1.5" />
    </>
  ),
};

export function ProductArt({ name, size = 64 }: { name: ArtName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      {ART[name]}
    </svg>
  );
}
