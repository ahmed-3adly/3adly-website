"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { AddSource } from "../AddSource";
import { DataTable } from "../DataTable";
import { formatCount } from "../money";
import { SOURCES, type Source } from "../network";
import { SourceDetail } from "../SourceDetail";
import { SourceIcon } from "../SourceIcon";
import { StatusMark } from "../StatusMark";
import type { ViewProps } from "./types";

const FIRST_SOURCE_ID = "collections";

export function SourcesView({ onNavigate, newSources = [], onAddSource }: ViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [selectedId, setSelectedId] = useState(FIRST_SOURCE_ID);
  const sources = [...newSources, ...SOURCES];
  const selected = sources.find(({ id }) => id === selectedId) ?? SOURCES[0];

  if (isAdding) {
    const handleAdd = (source: Source) => { onAddSource?.(source); setSelectedId(source.id); setIsAdding(false); };
    return <AddSource onAdd={handleAdd} onCancel={() => setIsAdding(false)} />;
  }

  return (
    <div className="tl-split">
      <div>
        <div className="tl-toolbar">
          <p><b>{sources.length}</b> sources, <b>{sources.filter(({ status }) => status === "attention").length}</b> needs you to sign in again</p>
          <button type="button" className="tl-button" data-main onClick={() => setIsAdding(true)}><Plus size={16} aria-hidden="true" />Add source</button>
        </div>
        <DataTable caption="Data sources" rows={sources} getKey={({ id }) => id} selectedKey={selected.id} columns={[
          { label: "Source", render: ({ id, name, category }) => <button type="button" className="tl-rowlink" aria-pressed={id === selected.id} onClick={() => setSelectedId(id)}><span className="tl-source-name"><SourceIcon category={category} />{name}</span></button> },
          { label: "Category", render: ({ category }) => category },
          { label: "Last sync", stacked: "labelled", render: ({ sync }) => sync },
          { label: "Rows", isNumber: true, stacked: "labelled", render: ({ rows }) => formatCount(rows) },
          { label: "Status", stacked: "lead", render: ({ status }) => <StatusMark status={status} /> },
        ]} />
      </div>
      <SourceDetail source={selected} onNavigate={onNavigate} />
    </div>
  );
}
