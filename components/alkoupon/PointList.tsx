import type { Point } from "./content";

interface PointListProps {
  points: Point[];
  layout?: "stack" | "row";
}

const LAYOUT_CLASS = {
  stack: "space-y-9",
  row: "grid gap-9 md:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] md:gap-12",
};

export function PointList({ points, layout = "stack" }: PointListProps) {
  return (
    <ul className={LAYOUT_CLASS[layout]}>
      {points.map(({ title, text }) => (
        <li key={title}>
          <h3 className="font-syne font-bold text-xl leading-snug text-fg-primary text-balance">{title}</h3>
          <p className="mt-2 text-copy leading-[1.6] text-fg-secondary text-pretty max-w-[46ch]">{text}</p>
        </li>
      ))}
    </ul>
  );
}
