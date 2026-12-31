"use client";

import { findRelease } from "../catalog";
import { Cover } from "../Cover";
import type { Delivery } from "../deliveries";
import { useDesk } from "../DeskProvider";

export function FixList({ deliveries }: { deliveries: Delivery[] }) {
  const { desk, openView } = useDesk();
  if (!deliveries.length) return <p className="ro-all-good">Nothing to fix. Every package arrived.</p>;
  return (
    <ul className="ro-fix-list" aria-label="To fix">
      {deliveries.map(({ id, releaseId, store, reason }) => {
        const { title, cover } = findRelease(desk.releases, releaseId);
        return <li key={id}><Cover picture={cover} /><p><strong>{title}, {store}</strong><span>{reason}</span></p><button type="button" className="ro-button" aria-label={`Fix ${title} for ${store}`} onClick={() => openView("deliveries", id)}>Fix it</button></li>;
      })}
    </ul>
  );
}
