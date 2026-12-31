"use client";

import { useState } from "react";
import { Columns3, Plus } from "lucide-react";

import { formatDate, getTotalLength, type Release } from "../catalog";
import { DataTable, type Column } from "../DataTable";
import { isLive } from "../deliveries";
import { useDesk } from "../DeskProvider";
import { ExportButton } from "../ExportButton";
import { Filter } from "../Filter";
import { ReleaseName } from "../ReleaseName";
import { isMatch } from "../search";
import { SearchBox } from "../SearchBox";
import { ViewHead } from "../ViewHead";
import { BulkBar } from "./BulkBar";
import { ReleaseForm } from "./ReleaseForm";
import { ReleasePage } from "./ReleasePage";
import { SendForm } from "./SendForm";

const FIRST_COLUMNS = ["Type", "UPC", "Release date", "Songs"];
const ANY_TYPE = "Any type";
const ANY_ARTIST = "Any artist";
const ANY_GENRE = "Any genre";
const ICON_SIZE = 17;

export function ReleasesView({ itemId }: { itemId?: string }) {
  const { desk, dispatch } = useDesk();
  const [pageId, setPageId] = useState(itemId);
  const [task, setTask] = useState<"add" | "send" | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState(ANY_TYPE);
  const [artist, setArtist] = useState(ANY_ARTIST);
  const [genre, setGenre] = useState(ANY_GENRE);
  const [shown, setShown] = useState(FIRST_COLUMNS);
  const [draft, setDraft] = useState<string[] | null>(null);

  const page = desk.releases.find(({ id }) => id === pageId);
  if (page) return <ReleasePage key={page.id} release={page} onBack={() => setPageId(undefined)} />;

  const choices: Column<Release>[] = [
    { label: "Type", render: (release) => release.kind },
    { label: "UPC", isExtra: true, render: ({ upc }) => <span className="ro-code">{upc}</span> },
    { label: "Release date", isExtra: true, render: ({ date }) => formatDate(date) },
    { label: "Songs", isNumber: true, render: ({ tracks }) => tracks.length },
    { label: "Length", isNumber: true, render: ({ tracks }) => getTotalLength(tracks) },
    { label: "Stores", isNumber: true, render: ({ id }) => desk.deliveries.filter((delivery) => delivery.releaseId === id && isLive(delivery)).length },
    { label: "Videos", isNumber: true, render: ({ id }) => desk.videos.filter(({ releaseId }) => releaseId === id).length },
    { label: "Genre", render: (release) => release.genre },
    { label: "Rights", render: ({ rights }) => rights },
    { label: "Arabic name", render: ({ titleAr }) => <span lang="ar" dir="rtl">{titleAr}</span> },
  ];
  const rows = desk.releases.filter((release) => isMatch(query, release.title, release.titleAr, release.upc) && (kind === ANY_TYPE || release.kind === kind) && (artist === ANY_ARTIST || release.artist === artist) && (genre === ANY_GENRE || release.genre === genre));
  const pickedReleases = desk.releases.filter(({ id }) => picked.includes(id));
  const live = desk.deliveries.filter((delivery) => picked.includes(delivery.releaseId) && isLive(delivery));
  const toggle = (label: string) => setDraft((current) => current && (current.includes(label) ? current.filter((item) => item !== label) : [...current, label]));

  return (
    <div className="ro-view" data-open={Boolean(task)}>
      <div className="ro-list">
        <ViewHead title="Releases" note="Albums and singles, with everything a store asks for.">
          <button type="button" className="ro-button" data-quiet aria-expanded={Boolean(draft)} onClick={() => setDraft(draft ? null : shown)}><Columns3 size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Columns</button>
          <ExportButton name="releases" columns={["Name", "Arabic name", "Artist", "Type", "Genre", "UPC", "Release date"]} rows={rows.map((row) => [row.title, row.titleAr, row.artist, row.kind, row.genre, row.upc, row.date])} />
          <button type="button" className="ro-button" onClick={() => setTask("add")}><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add release</button>
        </ViewHead>
        {draft && (
          <fieldset className="ro-columns">
            <legend>Show these columns. The release name always stays.</legend>
            <div>{choices.map(({ label }) => <label key={label}><input type="checkbox" checked={draft.includes(label)} onChange={() => toggle(label)} />{label}</label>)}</div>
            <button type="button" className="ro-button" onClick={() => { setShown(draft); setDraft(null); }}>Apply</button>
            <button type="button" className="ro-button" data-quiet onClick={() => setDraft(null)}>Cancel</button>
          </fieldset>
        )}
        {picked.length ? (
          <BulkBar count={picked.length} liveCount={live.length} onSend={() => setTask("send")} onTakeDown={() => live.forEach(({ id }) => dispatch({ type: "take-down", id }))} onClear={() => { setPicked([]); setTask(null); }} />
        ) : (
          <div className="ro-filters">
            <SearchBox label="Search releases" value={query} onChange={setQuery} />
            <Filter label="Type" options={[ANY_TYPE, ...desk.lists.kinds.options]} value={kind} onChange={setKind} />
            <Filter label="Artist" options={[ANY_ARTIST, ...desk.artists.map(({ name }) => name)]} value={artist} onChange={setArtist} />
            <Filter label="Genre" options={[ANY_GENRE, ...desk.lists.genres.options]} value={genre} onChange={setGenre} />
          </div>
        )}
        <DataTable
          caption="Releases"
          rows={rows}
          getKey={({ id }) => id}
          picking={{ keys: picked, getName: ({ title }) => title, onPick: setPicked }}
          columns={[{ label: "Release", render: (release) => <ReleaseName release={release} onOpen={() => setPageId(release.id)} /> }, ...choices.filter(({ label }) => shown.includes(label))]}
        />
        {!rows.length && <p className="ro-empty">No release matches these filters.</p>}
      </div>
      {task === "add" && <ReleaseForm onSaved={setPageId} onClose={() => setTask(null)} />}
      {task === "send" && pickedReleases.length > 0 && <SendForm releases={pickedReleases} onSent={() => { setTask(null); setPicked([]); }} onClose={() => setTask(null)} />}
    </div>
  );
}
