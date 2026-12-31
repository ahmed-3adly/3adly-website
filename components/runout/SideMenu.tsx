"use client";

import { isBlocked } from "./deliveries";
import { useDesk } from "./DeskProvider";
import { MENU, type ViewId } from "./menu";
import { RunoutLogo } from "./RunoutLogo";

const ICON_SIZE = 18;

export function SideMenu({ isClosed }: { isClosed: boolean }) {
  const { desk, place, openView } = useDesk();
  const blocked = desk.deliveries.filter(isBlocked).length;

  return (
    <nav className="ro-menu" aria-label="Product menu">
      <RunoutLogo isShort={isClosed} />
      <select aria-label="Go to" value={place.view} onChange={(event) => openView(event.target.value as ViewId)}>
        {MENU.map(({ group, items }) => <optgroup key={group} label={group}>{items.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</optgroup>)}
      </select>
      {MENU.map(({ group, items }) => (
        <div key={group}>
          <h3>{group}</h3>
          <ul>
            {items.map(({ id, name, icon: Icon }) => (
              <li key={id}>
                <button type="button" aria-current={id === place.view ? "page" : undefined} onClick={() => openView(id)}>
                  <Icon size={ICON_SIZE} strokeWidth={1.6} aria-hidden="true" />
                  <span>{name}</span>
                  {id === "deliveries" && blocked > 0 && <b aria-label={`${blocked} to fix`}>{blocked}</b>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
