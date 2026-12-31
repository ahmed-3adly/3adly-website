"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";

import { AskDelete } from "../AskDelete";
import { DataTable } from "../DataTable";
import { useDesk } from "../DeskProvider";
import { ExportButton } from "../ExportButton";
import type { Change, FormField, FormValues } from "../form";
import { Panel } from "../Panel";
import { RecordForm } from "../RecordForm";
import { isMatch } from "../search";
import { SearchBox } from "../SearchBox";
import { TABLES, type TableId } from "../tables";

interface EditableTableProps {
  id: TableId;
  /** Draws the top of the screen, with the search, export and add buttons in it. */
  children: (tools: ReactNode) => ReactNode;
}

const ICON_SIZE = 17;
const NEW = -1;
const ARABIC = /[\u0600-\u06ff]/;

export function EditableTable({ id, children }: EditableTableProps) {
  const { desk, dispatch } = useDesk();
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { title, one, columns } = TABLES[id];
  const rows = desk.tables[id];
  const found = rows.filter((row) => isMatch(query, ...row));
  const open = openIndex === null ? undefined : rows[openIndex];
  const isNew = openIndex === NEW;
  const isTaken = (name: string) => rows.some((row, index) => index !== openIndex && row[0].toLowerCase() === name.toLowerCase());
  const fields: FormField[] = columns.map(({ label, options }, index) => ({ id: label, label, options, isRequired: true, check: index === 0 ? (value) => (isTaken(value) ? "This name is already here." : null) : undefined }));
  const first: FormValues = Object.fromEntries(columns.map(({ label, options }, index) => [label, open?.[index] ?? options?.[0] ?? ""]));
  const close = () => setOpenIndex(null);
  const handleSave = (values: FormValues, changes: Change[]) => {
    if (changes.length) dispatch({ type: "save-row", table: id, index: isNew ? null : openIndex, row: columns.map(({ label }) => values[label]), changes });
    close();
  };

  return (
    <div className="ro-view" data-open={isNew || Boolean(open)}>
      <div className="ro-list">
        {children(
          <>
            <SearchBox label={`Search ${title.toLowerCase()}`} value={query} onChange={setQuery} />
            <ExportButton name={id} columns={columns.map(({ label }) => label)} rows={found} />
            <button type="button" className="ro-button" onClick={() => setOpenIndex(NEW)}><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add {one}</button>
          </>,
        )}
        <DataTable caption={title} rows={found} getKey={(row) => row[0]} selectedKey={open?.[0]} columns={columns.map(({ label }, index) => ({
          label,
          render: (row: string[]) => index === 0
            ? <span className="ro-name"><button type="button" aria-expanded={row === open} onClick={() => setOpenIndex(row === open ? null : rows.indexOf(row))}><strong>{row[0]}</strong></button></span>
            : ARABIC.test(row[index]) ? <span lang="ar" dir="rtl">{row[index]}</span> : row[index],
        }))} />
        {!found.length && <p className="ro-empty">Nothing matches “{query}”.</p>}
      </div>
      {(isNew || open) && openIndex !== null && (
        <Panel title={open ? `Edit ${open[0]}` : `Add a ${one}`} note={title} onClose={close}>
          <RecordForm key={openIndex} fields={fields} first={first} saveLabel={open ? "Save changes" : `Add ${one}`} onSave={handleSave} onCancel={close} />
          {open && <AskDelete label={`Delete this ${one}`} confirm={`Delete ${one}`} warning={`${open[0]} leaves the list. The audit log keeps a copy.`} onConfirm={() => { dispatch({ type: "delete-row", table: id, index: openIndex }); close(); }} />}
        </Panel>
      )}
    </div>
  );
}
