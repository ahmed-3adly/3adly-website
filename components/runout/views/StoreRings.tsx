"use client";

import { findRelease } from "../catalog";
import { STATUS_NAMES } from "../deliveries";
import { useDesk } from "../DeskProvider";
import { Ring } from "../Ring";

/** One ring for every package, so a store with a problem shows before you read a number. */
export function StoreRings() {
  const { desk, openView } = useDesk();
  return (
    <section>
      <h4>Packages in each store</h4>
      <ul className="ro-store-rings">
        {desk.tables.stores.map(([store]) => (
          <li key={store}>
            <span>{store}</span>
            <span>
              {desk.deliveries.filter((delivery) => delivery.store === store).map(({ id, releaseId, status }) => {
                const name = `${findRelease(desk.releases, releaseId).title}: ${STATUS_NAMES[status]}`;
                return <button key={id} type="button" title={name} aria-label={name} onClick={() => openView("deliveries", id)}><Ring status={status} isShort /></button>;
              })}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
