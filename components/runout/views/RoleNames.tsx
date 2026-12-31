"use client";

import { useState } from "react";

import { DataTable } from "../DataTable";
import { useDesk } from "../DeskProvider";
import type { RoleName } from "../roles";
import { InlineEdit } from "./InlineEdit";

export function RoleNames() {
  const { desk, dispatch } = useDesk();
  const stores = desk.tables.stores.map(([name]) => name);
  const [store, setStore] = useState(stores[0]);
  const empty = desk.roles.filter(({ inStores }) => !inStores[store]).length;

  return (
    <>
      <div className="ro-filters"><label>Store<select value={store} onChange={(event) => setStore(event.target.value)}>{stores.map((name) => <option key={name}>{name}</option>)}</select></label></div>
      <DataTable<RoleName> caption={`Role names at ${store}`} rows={desk.roles} getKey={({ role }) => role + store} columns={[
        { label: "Role here", render: ({ role }) => <strong>{role}</strong> },
        { label: `Name at ${store}`, render: ({ role, inStores }) => <InlineEdit label={`${role} at ${store}`} value={inStores[store] ?? ""} onSave={(name) => dispatch({ type: "name-role", role, store, name })} /> },
      ]} />
      <p className="ro-small" role="status">{empty ? `${empty} without a name. ${store} will show our own word for ${empty === 1 ? "it" : "them"}.` : `Every role has a name at ${store}.`}</p>
    </>
  );
}
