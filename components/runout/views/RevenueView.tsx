"use client";

import { useState } from "react";

import { DataTable } from "../DataTable";
import { ExportButton } from "../ExportButton";
import { REVENUE } from "../revenue";
import { Tabs } from "../Tabs";
import { ViewHead } from "../ViewHead";

const TABS = ["Reports", "Files"] as const;
const ALL_STORES = "All stores";
const FILES = [
  { name: "spotify_2026_06.csv", store: "Spotify", rows: 18_204, state: "Read" },
  { name: "anghami_q2.csv", store: "Anghami", rows: 9_310, state: "Read" },
  { name: "deezer_06.csv", store: "Deezer", rows: 2_118, state: "Read" },
  { name: "applemusic_06.csv", store: "Apple Music", rows: 7_945, state: "Reading" },
];
const STORES = [ALL_STORES, ...new Set(REVENUE.map(({ store }) => store))];
const count = new Intl.NumberFormat("en");
const dollars = new Intl.NumberFormat("en", { style: "currency", currency: "USD" });

export function RevenueView() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Reports");
  const [store, setStore] = useState(ALL_STORES);
  const rows = REVENUE.filter((row) => store === ALL_STORES || row.store === store);
  const total = rows.reduce((sum, { amount }) => sum + amount, 0);

  return (
    <div className="ro-view">
      <div className="ro-list">
        <ViewHead title="Revenue" note="Each store sends its own file. Here they read as one.">
          <ExportButton name="revenue" columns={["Song", "Artist", "Store", "Plays", "Amount"]} rows={rows.map((row) => [row.song, row.artist, row.store, String(row.plays), String(row.amount)])} />
        </ViewHead>
        <Tabs label="Show" names={TABS} active={tab} onPick={setTab} />
        {tab === "Reports" ? (
          <>
            <div className="ro-filters"><label>Store<select value={store} onChange={(event) => setStore(event.target.value)}>{STORES.map((name) => <option key={name}>{name}</option>)}</select></label></div>
            <DataTable caption="Revenue by song and store" rows={rows} getKey={(row) => row.song + row.store} columns={[
              { label: "Song", render: ({ song, artist }) => <span className="ro-name"><span><strong>{song}</strong><small>{artist}</small></span></span> },
              { label: "Store", render: (row) => row.store },
              { label: "Plays", isNumber: true, render: ({ plays }) => count.format(plays) },
              { label: "Amount", isNumber: true, render: ({ amount }) => dollars.format(amount) },
            ]} />
            <p className="ro-total" aria-live="polite"><span>Total, {store.toLowerCase() === "all stores" ? "all stores" : store}</span><strong>{dollars.format(total)}</strong></p>
          </>
        ) : (
          <DataTable caption="Files from the stores" rows={FILES} getKey={({ name }) => name} columns={[
            { label: "File", render: ({ name }) => <strong className="ro-code">{name}</strong> },
            { label: "Store", render: (row) => row.store },
            { label: "Rows", isNumber: true, render: (row) => count.format(row.rows) },
            { label: "State", render: ({ state }) => state },
          ]} />
        )}
      </div>
    </div>
  );
}
