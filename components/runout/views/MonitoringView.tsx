"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { AskDelete } from "../AskDelete";
import { DataTable } from "../DataTable";
import { getNewId } from "../desk";
import { useDesk } from "../DeskProvider";
import { ExportButton } from "../ExportButton";
import { Filter } from "../Filter";
import type { Change, FormField, FormValues } from "../form";
import { Panel } from "../Panel";
import { RecordForm } from "../RecordForm";
import { PLATFORMS, REPORT_ACTIONS, USE_KINDS, type ReportAction } from "../reports";
import { ViewHead } from "../ViewHead";

const ANY_PLATFORM = "Any platform";
const ANY_DECISION = "Any decision";
const NEW = "new";
const ICON_SIZE = 17;
const views = new Intl.NumberFormat("en");

export function MonitoringView() {
  const { desk, dispatch } = useDesk();
  const [platform, setPlatform] = useState(ANY_PLATFORM);
  const [decision, setDecision] = useState(ANY_DECISION);
  const [openId, setOpenId] = useState<string | null>(null);
  const waiting = desk.reports.filter(({ action }) => action === "Open").length;
  const rows = desk.reports.filter((report) => (platform === ANY_PLATFORM || report.platform === platform) && (decision === ANY_DECISION || report.action === decision));
  const open = desk.reports.find(({ id }) => id === openId);
  const songs = desk.releases.flatMap(({ tracks }) => tracks.map(({ name }) => name));
  const fields: FormField[] = [
    { id: "song", label: "Song", options: songs },
    { id: "channel", label: "Channel", isRequired: true },
    { id: "platform", label: "Platform", options: [...PLATFORMS] },
    { id: "kind", label: "Use", options: [...USE_KINDS] },
    { id: "views", label: "Views", type: "number", isRequired: true, check: (value) => (Number(value) >= 0 ? null : "Views cannot be less than zero.") },
  ];
  const first: FormValues = open ? { song: open.song, channel: open.channel, platform: open.platform, kind: open.kind, views: String(open.views) } : { song: songs[0], platform: PLATFORMS[0], kind: USE_KINDS[0] };
  const handleSave = (values: FormValues, changes: Change[]) => {
    const { song, channel, kind } = values;
    if (changes.length) dispatch({ type: "save-report", report: { id: open?.id ?? getNewId(desk), song, channel, platform: values.platform, kind, views: Number(values.views), action: open?.action ?? "Open" }, changes });
    setOpenId(null);
  };

  return (
    <div className="ro-view" data-open={Boolean(openId)}>
      <div className="ro-list">
        <ViewHead title="Monitoring" note={waiting ? `Songs used by other channels. ${waiting} waiting for a decision.` : "Songs used by other channels. Every one has a decision."}>
          <ExportButton name="monitoring" columns={["Song", "Channel", "Platform", "Use", "Views", "Decision"]} rows={rows.map((row) => [row.song, row.channel, row.platform, row.kind, String(row.views), row.action])} />
          <button type="button" className="ro-button" onClick={() => setOpenId(NEW)}><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add report</button>
        </ViewHead>
        <div className="ro-filters">
          <Filter label="Platform" options={[ANY_PLATFORM, ...PLATFORMS]} value={platform} onChange={setPlatform} />
          <Filter label="Decision" options={[ANY_DECISION, ...REPORT_ACTIONS]} value={decision} onChange={setDecision} />
        </div>
        <DataTable caption="Songs used by other channels" rows={rows} getKey={({ id }) => id} selectedKey={openId ?? undefined} columns={[
          { label: "Song", render: ({ id, song, channel }) => <span className="ro-name"><button type="button" aria-expanded={id === openId} onClick={() => setOpenId(id === openId ? null : id)}><strong>{song}</strong><small>on {channel}</small></button></span> },
          { label: "Platform", render: (row) => row.platform },
          { label: "Use", isExtra: true, render: ({ kind }) => kind },
          { label: "Views", isNumber: true, isExtra: true, render: (row) => views.format(row.views) },
          { label: "Decision", render: ({ id, song, action }) => <select className="ro-decide" aria-label={`Decision for ${song}`} value={action} onChange={(event) => dispatch({ type: "decide", id, action: event.target.value as ReportAction })}>{REPORT_ACTIONS.map((name) => <option key={name}>{name}</option>)}</select> },
        ]} />
        {!rows.length && <p className="ro-empty">No report matches these filters.</p>}
      </div>
      {openId && (
        <Panel title={open ? `Edit ${open.song}` : "Add a report"} note={open ? `On ${open.channel}` : "It starts as open, until someone decides."} onClose={() => setOpenId(null)}>
          <RecordForm key={openId} fields={fields} first={first} saveLabel={open ? "Save changes" : "Add report"} onSave={handleSave} onCancel={() => setOpenId(null)} />
          {open && <AskDelete label="Delete this report" confirm="Delete report" warning="The report goes away. The video on the other channel stays." onConfirm={() => { dispatch({ type: "delete-report", id: open.id }); setOpenId(null); }} />}
        </Panel>
      )}
    </div>
  );
}
