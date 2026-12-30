import type { ReactNode } from "react";

import { getLineColor } from "./lines";
import { formatMoney } from "./money";
import { getPickSide, type Match, type MatchSide } from "./matches";

const HEIGHT = 248;
const GAP = 8;
const MIN_BLOCK = 62;
const WIDTH = 100;
const CURVE = { start: 12, middle: 50, end: 86 };
const BUNDLE_GAP = 8;

interface Block extends MatchSide {
  top: number;
  height: number;
}

interface MatchLinesProps {
  match: Match;
  excludedIds: string[];
  renderControl: (side: MatchSide) => ReactNode;
}

/** Block heights follow the amounts, with a minimum so that small ones stay readable. */
export function MatchLines({ match, excludedIds, renderControl }: MatchLinesProps) {
  const left = toBlocks(match.a);
  const right = toBlocks(match.gap ? [...match.b, match.gap] : match.b);
  const pickSide = getPickSide(match);

  const renderSide = (side: "a" | "b", blocks: Block[]) => (
    <ul aria-label={`Source ${side.toUpperCase()}`}>
      {blocks.map((block) => (
        <li key={block.id} className="tl-side" data-side={side} data-gap={block.id === match.gap?.id} data-excluded={excludedIds.includes(block.id)} style={{ height: block.height }}>
          <label>
            {side === pickSide && renderControl(block)}
            <span>{block.label}<small>{block.meta}</small></span>
          </label>
          <b>{formatMoney(block.cents)}</b>
        </li>
      ))}
      {blocks.length === 0 && <li className="tl-side" data-side={side} data-empty="true" style={{ height: HEIGHT }}><span>No record found</span></li>}
    </ul>
  );

  return (
    <div className="tl-match-lines" style={{ height: HEIGHT }}>
      {renderSide("a", left)}
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
        {toRoutes(left, right, excludedIds).map(({ id, isExcluded, path }) => <path key={id} d={path} data-excluded={isExcluded} stroke={getLineColor(match.line)} />)}
      </svg>
      {renderSide("b", right)}
    </div>
  );
}

function toBlocks(sides: MatchSide[]): Block[] {
  const available = HEIGHT - GAP * (sides.length - 1);
  const total = sides.reduce((sum, { cents }) => sum + cents, 0);
  const raw = sides.map(({ cents }) => Math.max(MIN_BLOCK, (cents / total) * available));
  const overflow = raw.reduce((sum, height) => sum + height, 0) - available;
  const tallest = raw.indexOf(Math.max(...raw));
  let top = 0;
  return sides.map((side, index) => {
    const height = index === tallest ? raw[index] - overflow : raw[index];
    const block = { ...side, top, height };
    top += height + GAP;
    return block;
  });
}

/** Side by side at the end they share, then apart to each block, like lines on the map. */
function toRoutes(left: Block[], right: Block[], excludedIds: string[]) {
  const middle = HEIGHT / 2;
  if (right.length === 0) return left.map(({ id }) => ({ id, isExcluded: true, path: `M0 ${middle}H${WIDTH}` }));
  const isSplitRight = left.length === 1;
  const ends = isSplitRight ? right : left;
  const [shared] = isSplitRight ? left : right;
  return ends.map(({ id, top, height }, index) => {
    const sharedY = shared.top + shared.height / 2 + (index - (ends.length - 1) / 2) * BUNDLE_GAP;
    const endY = top + height / 2;
    const [fromY, toY] = isSplitRight ? [sharedY, endY] : [endY, sharedY];
    return { id, isExcluded: [id, shared.id].some((one) => excludedIds.includes(one)), path: `M0 ${fromY}H${CURVE.start}C${CURVE.middle} ${fromY} ${CURVE.middle} ${toY} ${CURVE.end} ${toY}H${WIDTH}` };
  });
}
