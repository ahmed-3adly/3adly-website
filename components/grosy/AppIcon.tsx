import { G_PATH, LEAF_PATH } from "./GrosyMark";

export type IconTheme = "default" | "light" | "mono";

const THEMES: Record<IconTheme, { background: string; letter: string; leaf: string }> = {
  default: { background: "var(--g-aubergine)", letter: "var(--g-lemon)", leaf: "var(--g-sprout)" },
  light: { background: "var(--g-lemon)", letter: "var(--g-aubergine)", leaf: "var(--g-leaf)" },
  mono: { background: "var(--g-mono-tile)", letter: "var(--g-shelf)", leaf: "var(--g-mono-leaf)" },
};

export function AppIcon({ size, theme = "default", hasGuides = false }: { size: number; theme?: IconTheme; hasGuides?: boolean }) {
  const { background, letter, leaf } = THEMES[theme];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" role="img" aria-label={`Grosy app icon, ${theme} version`} style={{ maxWidth: "100%", height: "auto", flexShrink: 0 }}>
      <rect width="100" height="100" rx="23" fill={background} />
      <path d={G_PATH} stroke={letter} strokeWidth="13" strokeLinejoin="round" />
      <path d={LEAF_PATH} fill={leaf} />
      {hasGuides && (
        <g stroke="var(--g-shelf)" strokeOpacity=".55" strokeWidth=".35" strokeDasharray="1.4 1.4">
          <circle cx="50" cy="54" r="30.5" />
          <circle cx="50" cy="54" r="17.5" />
          <path d="M0 54H100M50 0V100M10 10H90V90H10Z" />
        </g>
      )}
    </svg>
  );
}
