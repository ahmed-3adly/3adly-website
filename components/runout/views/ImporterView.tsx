"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { DataTable } from "../DataTable";
import { Tabs } from "../Tabs";
import { ViewHead } from "../ViewHead";
import { ImportProblem } from "./ImportProblem";
import { IMPORT_STEPS, useImporter, type ImportRow } from "./useImporter";

const TABS = ["Needs a fix", "Imported"] as const;
const ICON_SIZE = 15;

export function ImporterView() {
  const { rows, step, isRunning, isDone, start, restart, retry } = useImporter();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Needs a fix");
  const broken = rows.filter(({ problem }) => problem);
  const imported = rows.filter(({ problem }) => !problem);
  const table = (caption: string, list: ImportRow[]) => (
    <DataTable caption={caption} rows={list} getKey={({ id }) => id} columns={[
      { label: "Release", render: ({ title, artist }) => <span className="ro-name"><span><strong>{title}</strong><small>{artist}</small></span></span> },
      { label: "Type", render: ({ kind }) => kind },
      { label: "Tracks", isNumber: true, render: ({ tracks }) => tracks },
    ]} />
  );

  return (
    <div className="ro-view">
      <div className="ro-list">
        <ViewHead title="Importer" note={isDone ? `${imported.length} of ${rows.length} releases are in. One bad row never stops the others.` : "july_releases.zip, 5 releases, 1.2 GB"}>
          {isDone
            ? <button type="button" className="ro-button" data-quiet onClick={restart}>Import again</button>
            : <button type="button" className="ro-button" disabled={isRunning} onClick={start}>{isRunning ? "Importing" : "Start import"}</button>}
        </ViewHead>
        <ol className="ro-steps" aria-label="Import steps">
          {IMPORT_STEPS.map((name, index) => <li key={name} data-state={index < step ? "done" : index === step ? "now" : "next"} aria-current={index === step ? "step" : undefined}><span>{index < step && <Check size={ICON_SIZE} strokeWidth={2} aria-hidden="true" />}</span>{name}</li>)}
        </ol>
        {!isDone && table("Releases in the file", rows)}
        {isDone && (
          <>
            <Tabs label="Results" names={TABS} active={tab} counts={{ "Needs a fix": broken.length, Imported: imported.length }} onPick={setTab} />
            {tab === "Imported" && table("Imported releases", imported)}
            {tab === "Needs a fix" && (broken.length
              ? <ul className="ro-problems">{broken.map((row) => row.problem && <ImportProblem key={row.id} row={row} problem={row.problem} onRetry={(value) => retry(row, value)} />)}</ul>
              : <p className="ro-empty">All {rows.length} releases are in. The fixes are in the audit log.</p>)}
          </>
        )}
      </div>
    </div>
  );
}
