import { getLineColor, type Line, type LineId } from "../lines";

export interface Bank {
  id: string;
  name: string;
  detail: string;
}

const HOME_BANK: Record<LineId, string> = { cards: "operating", shop: "operating", app: "collections", invoices: "euro" };
const FALLBACK_BANK: Partial<Record<LineId, string>> = { invoices: "collections" };
const MAP = { width: 520, height: 340, nameX: 0, startX: 130, bankX: 350, booksX: 500, bundle: 9 };
const PADDING = 44;
const LINE_END = 310;
/** Curves finish before the bank name starts, so a line never runs through text. */
const CURVE = { start: 150, middle: 208, end: 266 };

interface GrowingMapProps {
  lines: Line[];
  banks: Bank[];
  hasBooks: boolean;
}

/** Lines are sorted by the bank they end in, so routes never cross. */
export function GrowingMap({ lines, banks, hasBooks }: GrowingMapProps) {
  const toBankIndex = ({ id }: Line) => Math.max(0, [HOME_BANK[id], FALLBACK_BANK[id]].map((bankId) => banks.findIndex((bank) => bank.id === bankId)).find((index) => index >= 0) ?? 0);
  const sorted = [...lines].sort((first, second) => toBankIndex(first) - toBankIndex(second));
  const toY = (index: number, count: number) => PADDING + ((index + 0.5) / count) * (MAP.height - PADDING);
  const label = `Map: ${lines.map(({ name }) => name).join(", ") || "no source yet"}${banks.length > 0 ? `, to ${banks.map(({ name }) => name).join(", ")}` : ""}${hasBooks ? " and the ledger" : ""}`;

  return (
    <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} role="img" aria-label={label}>
      {sorted.map((line, index) => {
        const { id, name } = line;
        const startY = toY(index, sorted.length);
        const bankIndex = toBankIndex(line);
        const mates = sorted.filter((other) => toBankIndex(other) === bankIndex);
        const offset = mates.indexOf(line) - (mates.length - 1) / 2;
        const endY = toY(bankIndex, banks.length) + offset * MAP.bundle;
        const route = banks.length > 0 ? `M${MAP.startX} ${startY}H${CURVE.start}C${CURVE.middle} ${startY} ${CURVE.middle} ${endY} ${CURVE.end} ${endY}H${MAP.bankX}` : `M${MAP.startX} ${startY}H${LINE_END}`;
        const toBooks = `M${MAP.bankX} ${endY}H${MAP.booksX}`;
        return (
          <g key={id}>
            <path className="tl-casing" pathLength="1" d={route} /><path key={route} pathLength="1" stroke={getLineColor(id)} d={route} />
            {hasBooks && <><path className="tl-casing" pathLength="1" d={toBooks} /><path pathLength="1" stroke={getLineColor(id)} d={toBooks} /></>}
            <circle cx={MAP.startX} cy={startY} r="6" />
            <text x={MAP.nameX} y={startY + 5}>{name}</text>
          </g>
        );
      })}
      {banks.map(({ id, name }, index) => {
        const count = sorted.filter((line) => toBankIndex(line) === index).length;
        const height = Math.max(0, count - 1) * MAP.bundle + 18;
        const y = toY(index, banks.length);
        return <g key={id}><rect x={MAP.bankX - 9} y={y - height / 2} width="18" height={height} rx="9" /><text x={MAP.bankX} y={y - height / 2 - 11} textAnchor="middle">{name}</text></g>;
      })}
      {hasBooks && <><rect className="tl-grow-end" x={MAP.booksX} y={PADDING} width="4" height={MAP.height - PADDING} rx="2" /><text x={MAP.booksX + 4} y={PADDING - 14} textAnchor="end">Ledger</text></>}
    </svg>
  );
}
