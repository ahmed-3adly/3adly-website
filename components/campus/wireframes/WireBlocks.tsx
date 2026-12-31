import type { Block } from "./flows";

export function WireBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) => <WireBlock key={index} block={block} />);
}

function WireBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case "big": case "title": case "text": case "field": case "button": case "quiet":
      return <p className="cp-wire-text" data-kind={block.kind}>{block.label}</p>;
    case "card": case "sheet":
      return <div className="cp-wire-group" data-kind={block.kind}><WireBlocks blocks={block.blocks} /></div>;
    case "rows": case "photoRows": case "choices":
      return <ul className="cp-wire-items" data-kind={block.kind}>{block.items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
    case "tiles":
      return <ul className="cp-wire-tiles" data-count={block.count}>{Array.from({ length: block.count }, (_, index) => <li key={index} />)}</ul>;
    case "photo": case "code": case "gap":
      return <div className="cp-wire-shape" data-kind={block.kind} />;
  }
}
