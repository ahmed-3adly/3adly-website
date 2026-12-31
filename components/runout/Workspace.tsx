"use client";

import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { useDesk } from "./DeskProvider";
import { SideMenu } from "./SideMenu";
import { Screen } from "./Screen";
import { SearchAll } from "./SearchAll";

export const WORKSPACE_ID = "product";
const ICON_SIZE = 19;

export function Workspace() {
  const { place: { view, itemId, visit } } = useDesk();
  const [isClosed, setIsClosed] = useState(false);
  const ToggleIcon = isClosed ? PanelLeftOpen : PanelLeftClose;

  return (
    <div id={WORKSPACE_ID} className="ro ro-app" data-closed={isClosed} role="group" aria-label="Runout, working product">
      <SideMenu isClosed={isClosed} />
      <div className="ro-main">
        <div className="ro-bar">
          <button type="button" className="ro-icon" aria-label={isClosed ? "Open the menu" : "Close the menu"} aria-expanded={!isClosed} onClick={() => setIsClosed(!isClosed)}><ToggleIcon size={ICON_SIZE} strokeWidth={1.6} /></button>
          <SearchAll />
          <p>Sample data</p>
        </div>
        <div className="ro-screen"><Screen key={`${view}-${visit}`} id={view} itemId={itemId} /></div>
      </div>
    </div>
  );
}
