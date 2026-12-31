"use client";

import { useState } from "react";

import type { AuditEntry, AuditKind } from "../audit";
import { DataTable } from "../DataTable";
import { useDesk } from "../DeskProvider";
import { ExportButton } from "../ExportButton";
import { Panel } from "../Panel";
import { ViewHead } from "../ViewHead";

const ANYONE = "Anyone";
const ANY_ACTION = "Any action";
const KINDS: AuditKind[] = ["Create", "Edit", "Delete", "Send", "Take down", "Import"];

export function AuditView() {
  const { desk: { audit } } = useDesk();
  const [who, setWho] = useState(ANYONE);
  const [kind, setKind] = useState(ANY_ACTION);
  const [openId, setOpenId] = useState<string | null>(audit[0].id);
  const rows = audit.filter((entry) => (who === ANYONE || entry.who === who) && (kind === ANY_ACTION || entry.kind === kind));
  const open = rows.find(({ id }) => id === openId);

  return (
    <div className="ro-view" data-open={Boolean(open)}>
      <div className="ro-list">
        <ViewHead title="Audit log" note="Who changed what, and what it was before.">
          <ExportButton name="audit-log" columns={["Change", "Place", "Action", "Person", "When"]} rows={rows.map((row) => [row.what, row.place, row.kind, row.who, row.when])} />
        </ViewHead>
        <div className="ro-filters">
          <label>Person<select value={who} onChange={(event) => setWho(event.target.value)}>{[ANYONE, ...new Set(audit.map((entry) => entry.who))].map((name) => <option key={name}>{name}</option>)}</select></label>
          <label>Action<select value={kind} onChange={(event) => setKind(event.target.value)}>{[ANY_ACTION, ...KINDS].map((name) => <option key={name}>{name}</option>)}</select></label>
        </div>
        <DataTable<AuditEntry> caption="Audit log" rows={rows} getKey={({ id }) => id} selectedKey={openId ?? undefined} columns={[
          { label: "Change", render: ({ id, what, place }) => <span className="ro-name"><button type="button" aria-expanded={id === openId} onClick={() => setOpenId(id === openId ? null : id)}><strong>{what}</strong><small>{place}</small></button></span> },
          { label: "Action", render: (entry) => <span className="ro-kind" data-kind={entry.kind}>{entry.kind}</span> },
          { label: "Person", render: (entry) => entry.who },
          { label: "When", render: ({ when }) => when },
        ]} />
        {!rows.length && <p className="ro-empty">No change matches these two filters.</p>}
      </div>
      {open && (
        <Panel title={open.what} note={`${open.who}, ${open.when}`} onClose={() => setOpenId(null)}>
          {open.changes.map(({ field, before, after }) => (
            <section key={field} className="ro-change"><h5>{field}</h5><dl><div><dt>Before</dt><dd>{before}</dd></div><div><dt>After</dt><dd>{after}</dd></div></dl></section>
          ))}
          <p className="ro-small">Only the fields that changed are listed.</p>
        </Panel>
      )}
    </div>
  );
}
