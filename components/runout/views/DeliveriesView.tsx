"use client";

import { useState } from "react";

import { findRelease } from "../catalog";
import { DataTable } from "../DataTable";
import { isBlocked, isLive } from "../deliveries";
import { useDesk } from "../DeskProvider";
import { ReleaseName } from "../ReleaseName";
import { Ring } from "../Ring";
import { Tabs } from "../Tabs";
import { ViewHead } from "../ViewHead";
import { DeliveryPanel } from "./DeliveryPanel";

const FILTERS = ["All", "To fix", "In the store"] as const;
type Filter = (typeof FILTERS)[number];

export function DeliveriesView({ itemId }: { itemId?: string }) {
  const { desk } = useDesk();
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(itemId ?? null);

  const rows = desk.deliveries.filter((delivery) => filter === "All" || (filter === "To fix" ? isBlocked(delivery) : isLive(delivery)));
  const open = desk.deliveries.find(({ id }) => id === openId);

  return (
    <div className="ro-view" data-open={Boolean(open)}>
      <div className="ro-list">
        <ViewHead title="Deliveries" note="Where every release went, and what the store said." />
        <Tabs label="Show" names={FILTERS} active={filter} counts={{ "To fix": desk.deliveries.filter(isBlocked).length }} onPick={setFilter} />
        <DataTable
          caption="Deliveries to stores"
          rows={rows}
          getKey={({ id }) => id}
          selectedKey={openId ?? undefined}
          columns={[
            { label: "Release", render: ({ id, releaseId }) => <ReleaseName release={findRelease(desk.releases, releaseId)} isOpen={id === openId} onOpen={() => setOpenId(id === openId ? null : id)} /> },
            { label: "Store", render: ({ store }) => store },
            { label: "Territory", isExtra: true, render: ({ territory }) => territory },
            { label: "Sent", isExtra: true, render: ({ when }) => when },
            { label: "Status", render: ({ status }) => <Ring status={status} /> },
          ]}
        />
        {!rows.length && <p className="ro-empty">Nothing here. Fixed releases move to “In the store”.</p>}
      </div>
      {open && <DeliveryPanel key={open.id} delivery={open} onClose={() => setOpenId(null)} />}
    </div>
  );
}
