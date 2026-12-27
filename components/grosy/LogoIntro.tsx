import { G_PATH, LEAF_PATH } from "./GrosyMark";

/** The letter draws itself, the leaf opens at its tip, then the name rises. Without motion it shows the finished logo. */
export function LogoIntro({ name, size = 128 }: { name: string; size?: number }) {
  return (
    <div className="g-intro" aria-hidden="true">
      <svg width={size} height={size} viewBox="14 2 74 84" fill="none">
        <path className="g-intro-letter" d={G_PATH} pathLength={1} stroke="var(--g-lemon)" strokeWidth="13" strokeLinejoin="round" />
        <path className="g-intro-leaf" d={LEAF_PATH} fill="var(--g-sprout)" />
      </svg>
      <span className="g-intro-name"><strong>{name}</strong></span>
    </div>
  );
}
