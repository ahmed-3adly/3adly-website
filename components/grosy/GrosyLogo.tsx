import { G_PATH, LEAF_PATH } from "./GrosyMark";

/** Mark and name together. The viewBox hugs the drawing, so the CSS gap is the real gap. */
export function GrosyLogo({ name }: { name: string }) {
  return (
    <span className="g-brand">
      <svg viewBox="19.5 10 65 74.5" fill="none" aria-hidden="true">
        <path d={G_PATH} stroke="var(--g-aubergine)" strokeWidth="13" strokeLinejoin="round" />
        <path d={LEAF_PATH} fill="var(--g-sprout)" />
      </svg>
      <strong>{name}</strong>
    </span>
  );
}
