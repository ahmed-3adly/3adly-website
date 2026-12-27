export const G_PATH = "M68.4 38.6A24 24 0 1 0 74 54H54";
export const LEAF_PATH = "M61 29C60 17 70 10 84 11C85 24 75 32 61 29Z";

export function GrosyMark({ size = 32, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="14 6 74 80" fill="none" aria-hidden="true">
      <path d={G_PATH} stroke={color} strokeWidth="13" strokeLinejoin="round" />
      <path d={LEAF_PATH} fill="var(--g-sprout)" />
    </svg>
  );
}
