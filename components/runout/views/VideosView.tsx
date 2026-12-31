"use client";

import { useState } from "react";
import { Download } from "lucide-react";

import { getIsrcProblem } from "../codes";
import { find, getSongCodes } from "../desk";
import { useDesk } from "../DeskProvider";
import { ExportButton } from "../ExportButton";
import { Filter } from "../Filter";
import { Panel } from "../Panel";
import { RecordForm } from "../RecordForm";
import { isMatch } from "../search";
import { SearchBox } from "../SearchBox";
import type { Video } from "../videos";
import { ViewHead } from "../ViewHead";
import { VideoGrid } from "./VideoGrid";

const ANY_TYPE = "Any type";
const ANY_RELEASE = "Any release";
const ICON_SIZE = 17;

function saveVideo({ id, src }: Video) {
  const link = document.createElement("a");
  link.href = src;
  link.download = `${id}.mp4`;
  link.click();
}

export function VideosView() {
  const { desk, dispatch } = useDesk();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState(ANY_TYPE);
  const [title, setTitle] = useState(ANY_RELEASE);
  const [picked, setPicked] = useState<string[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const getTitle = ({ releaseId }: Video) => find(desk.releases, releaseId).title;
  const rows = desk.videos.filter((video) => isMatch(query, video.name, video.isrc) && (kind === ANY_TYPE || video.kind === kind) && (title === ANY_RELEASE || getTitle(video) === title));
  const editing = desk.videos.find(({ id }) => id === editId);

  return (
    <div className="ro-view" data-open={Boolean(editing)}>
      <div className="ro-list">
        <ViewHead title="Videos" note="Silent samples, made from the posters and photos. Press play.">
          {picked.length > 0 && <button type="button" className="ro-button" onClick={() => desk.videos.filter(({ id }) => picked.includes(id)).forEach(saveVideo)}><Download size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Download {picked.length}</button>}
          <ExportButton name="videos" columns={["Video", "Type", "Release", "Video ISRC"]} rows={rows.map((video) => [video.name, video.kind, getTitle(video), video.isrc])} />
        </ViewHead>
        <div className="ro-filters">
          <SearchBox label="Search videos" value={query} onChange={setQuery} />
          <Filter label="Type" options={[ANY_TYPE, ...desk.lists.videoKinds.options]} value={kind} onChange={setKind} />
          <Filter label="Release" options={[ANY_RELEASE, ...desk.releases.map((release) => release.title)]} value={title} onChange={setTitle} />
        </div>
        {rows.length ? <VideoGrid videos={rows} picking={{ ids: picked, onPick: setPicked }} onEdit={({ id }) => setEditId(id)} /> : <p className="ro-empty">No video matches these filters.</p>}
      </div>
      {editing && (
        <Panel title={`Edit ${editing.name}`} note={`On ${getTitle(editing)}`} onClose={() => setEditId(null)}>
          <RecordForm
            key={editing.id}
            fields={[
              { id: "name", label: "Name", isRequired: true },
              { id: "kind", label: "Type", options: desk.lists.videoKinds.options },
              { id: "isrc", label: "Video code (ISRC)", isRequired: true, check: (value) => getIsrcProblem(value, getSongCodes(desk).filter((code) => code !== editing.isrc)) },
            ]}
            first={{ name: editing.name, kind: editing.kind, isrc: editing.isrc }}
            saveLabel="Save changes"
            onSave={({ name, kind: newKind, isrc }, changes) => { if (changes.length) dispatch({ type: "save-video", video: { ...editing, name, kind: newKind, isrc }, changes }); setEditId(null); }}
            onCancel={() => setEditId(null)}
          />
        </Panel>
      )}
    </div>
  );
}
