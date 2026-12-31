"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import { countUses } from "../actions/settingsActions";
import { DataTable } from "../DataTable";
import { useDesk } from "../DeskProvider";
import type { ListId } from "../lists";
import { RecordForm } from "../RecordForm";
import { Tabs } from "../Tabs";
import { ViewHead } from "../ViewHead";
import { toCount } from "../words";
import { InlineEdit } from "./InlineEdit";
import { MoveOption } from "./MoveOption";

const ICON_SIZE = 17;

export function ListsView() {
  const { desk, dispatch } = useDesk();
  const [listId, setListId] = useState<ListId>("genres");
  const [isAdding, setIsAdding] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const { name, usedIn, options } = desk.lists[listId];
  const entries = Object.entries(desk.lists) as [ListId, (typeof desk.lists)[ListId]][];
  const checkName = (value: string) => {
    if (!value) return "Give it a name.";
    return options.some((option) => option.toLowerCase() === value.toLowerCase()) ? "This list already has that name." : null;
  };
  const handlePick = (picked: string) => {
    const next = entries.find(([, list]) => list.name === picked);
    if (next) setListId(next[0]);
    setRemoving(null);
    setIsAdding(false);
  };

  return (
    <div className="ro-view">
      <div className="ro-list">
        <ViewHead title="Lists" note="Change a word once, and every record and form that uses it changes too.">
          {!isAdding && <button type="button" className="ro-button" onClick={() => setIsAdding(true)}>Add to {name.toLowerCase()}</button>}
        </ViewHead>
        <Tabs label="Lists" names={entries.map(([, list]) => list.name)} active={name} onPick={handlePick} />
        {isAdding && <div className="ro-inline-form"><RecordForm fields={[{ id: "option", label: `New ${name.toLowerCase()}`, isRequired: true, check: checkName }]} first={{}} saveLabel="Add" onSave={({ option }) => { dispatch({ type: "add-option", list: listId, option }); setIsAdding(false); }} onCancel={() => setIsAdding(false)} /></div>}
        {removing && <MoveOption option={removing} count={countUses(desk, listId, removing)} usedIn={usedIn} others={options.filter((option) => option !== removing)} onMove={(to) => { dispatch({ type: "replace-option", list: listId, from: removing, to }); setRemoving(null); }} onCancel={() => setRemoving(null)} />}
        <DataTable caption={name} rows={options} getKey={(option) => listId + option} columns={[
          { label: "Name", render: (option) => <InlineEdit label={option} value={option} check={checkName} onSave={(to) => dispatch({ type: "replace-option", list: listId, from: option, to })} /> },
          { label: "Used by", render: (option) => { const count = countUses(desk, listId, option); return count ? toCount(count, usedIn) : <span className="ro-none">Nothing yet</span>; } },
          { label: "Delete", render: (option) => <button type="button" className="ro-icon" aria-label={`Delete ${option}`} disabled={options.length < 2} onClick={() => setRemoving(option)}><Trash2 size={ICON_SIZE} strokeWidth={1.75} /></button> },
        ]} />
      </div>
    </div>
  );
}
