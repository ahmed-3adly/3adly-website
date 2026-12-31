"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import type { Release, Share } from "../catalog";
import { DataTable } from "../DataTable";
import { useDesk } from "../DeskProvider";
import type { Change, FormValues } from "../form";
import { RecordForm } from "../RecordForm";

const FULL = 100;
const ICON_SIZE = 17;

export function OwnersTab({ release }: { release: Release }) {
  const { desk, dispatch } = useDesk();
  const [editing, setEditing] = useState<number | "new" | null>(null);
  const { owners } = release;
  const total = owners.reduce((sum, { percent }) => sum + percent, 0);
  const share = typeof editing === "number" ? owners[editing] : undefined;
  const free = FULL - total + (share?.percent ?? 0);
  const territories = desk.tables.territories.map(([name]) => name);
  const handleSave = (values: FormValues, changes: Change[]) => {
    const saved: Share = { owner: values.owner, percent: Number(values.percent), territory: values.territory };
    const next = share ? owners.map((item) => (item === share ? saved : item)) : [...owners, saved];
    if (changes.length) dispatch({ type: "save-release", release: { ...release, owners: next }, changes, isInternal: true });
    setEditing(null);
  };

  return (
    <>
      {editing !== null && (
        <div className="ro-inline-form">
          <RecordForm
            key={editing}
            fields={[
              { id: "owner", label: "Owner", isRequired: true },
              { id: "percent", label: "Share, percent", type: "number", isRequired: true, help: `${free}% is free.`, check: (value) => (Number(value) > 0 && Number(value) <= free ? null : `Choose a number from 1 to ${free}. The shares cannot pass 100%.`) },
              { id: "territory", label: "Territory", options: territories },
            ]}
            first={share ? { owner: share.owner, percent: String(share.percent), territory: share.territory } : { territory: territories[0] }}
            saveLabel="Save owner"
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </div>
      )}
      <DataTable caption="Owners" rows={owners} getKey={({ owner, territory }) => owner + territory} columns={[
        { label: "Owner", render: (item) => <span className="ro-name"><button type="button" onClick={() => setEditing(owners.indexOf(item))}><strong>{item.owner}</strong></button></span> },
        { label: "Territory", render: ({ territory }) => territory },
        { label: "Share", isNumber: true, render: ({ percent }) => `${percent}%` },
      ]} />
      <p className="ro-total"><span>{total === FULL ? "Every part has an owner" : `${FULL - total}% has no owner yet`}</span><strong>{total}%</strong></p>
      {total < FULL && <button type="button" className="ro-add" onClick={() => setEditing("new")}><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add an owner</button>}
    </>
  );
}
