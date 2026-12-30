import type { CSSProperties } from "react";

import { Frame } from "../Frame";
import { FEATURES } from "./content";

const ROUTE_COLORS = ["--tl-ink", "--tl-cards", "--tl-app", "--tl-invoices", "--tl-shop", "--tl-edge"];

export function FeatureNetwork() {
  return (
    <Frame label="All features by menu">
      <ul className="tl-network">
        {FEATURES.map(({ menu, items }, index) => (
          <li key={menu} style={{ "--tl-route-color": `var(${ROUTE_COLORS[index]})` } as CSSProperties}>
            <h3>{menu}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
