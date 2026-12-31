"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { useDesk } from "../DeskProvider";
import { WORKSPACE_ID } from "../Workspace";
import { CODE_ONLY, DESIGNED } from "./content";

const ICON_SIZE = 17;

export function ModuleList() {
  const { openView } = useDesk();
  const [active, setActive] = useState(0);

  return (
    <div className="ro-modules">
      <ol>
        {DESIGNED.map(({ name, does, pieces, view }, index) => (
          <li key={name}>
            <button type="button" aria-expanded={index === active} onClick={() => setActive(index)}>{name}</button>
            {index === active && (
              <div className="ro-module">
                <p>{does}</p>
                <ul>{pieces.map((piece) => <li key={piece}>{piece}</li>)}</ul>
                {view && <a href={`#${WORKSPACE_ID}`} onClick={() => openView(view)}>Open it in the product<ArrowUpRight size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" /></a>}
              </div>
            )}
          </li>
        ))}
      </ol>
      <p className="ro-code-only"><strong>Built by the developers, with no new screens:</strong> {CODE_ONLY}. Role names, updating many songs and store settings came after the first 15.</p>
      <p className="ro-code-only"><strong>A prototype you can click:</strong> about 15 of the 19 planned flows are connected. Releases is the largest part, with 204 links across 28 screens.</p>
    </div>
  );
}
