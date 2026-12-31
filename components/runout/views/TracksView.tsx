"use client";

import { useState } from "react";
import { Clapperboard, Plus } from "lucide-react";

import type { Release, Track } from "../catalog";
import { Cover } from "../Cover";
import { DataTable } from "../DataTable";
import { useDesk } from "../DeskProvider";
import { ExportButton } from "../ExportButton";
import { Filter } from "../Filter";
import { isMatch } from "../search";
import { SearchBox } from "../SearchBox";
import { ViewHead } from "../ViewHead";
import { TrackForm } from "./TrackForm";

interface Row {
  track: Track;
  release: Release;
  hasVideo: boolean;
}

const ANY_RELEASE = "Any release";
const ANY_AUDIO = "Any audio";
const VIDEO_CHOICES = ["All songs", "With a video", "Without a video"];
const NEW = "new";
const ICON_SIZE = 17;

export function TracksView({ itemId }: { itemId?: string }) {
  const { desk } = useDesk();
  const [openId, setOpenId] = useState<string | undefined>(itemId);
  const [query, setQuery] = useState("");
  const [title, setTitle] = useState(ANY_RELEASE);
  const [format, setFormat] = useState(ANY_AUDIO);
  const [video, setVideo] = useState(VIDEO_CHOICES[0]);
  const all: Row[] = desk.releases.flatMap((release) => release.tracks.map((track) => ({ track, release, hasVideo: desk.videos.some(({ trackId }) => trackId === track.id) })));
  const rows = all.filter(({ track, release, hasVideo }) => isMatch(query, track.name, track.nameAr, track.isrc) && (title === ANY_RELEASE || release.title === title) && (format === ANY_AUDIO || track.format === format) && (video === VIDEO_CHOICES[0] || hasVideo === (video === VIDEO_CHOICES[1])));
  const open = all.find(({ track }) => track.id === openId);

  return (
    <div className="ro-view" data-open={Boolean(open) || openId === NEW}>
      <div className="ro-list">
        <ViewHead title="Tracks" note="Every song has its own code, in both languages.">
          <ExportButton name="songs" columns={["Song", "Arabic name", "Release", "ISRC", "Length", "Audio"]} rows={rows.map(({ track, release }) => [track.name, track.nameAr, release.title, track.isrc, track.length, track.format])} />
          <button type="button" className="ro-button" onClick={() => setOpenId(NEW)}><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add song</button>
        </ViewHead>
        <div className="ro-filters">
          <SearchBox label="Search songs" value={query} onChange={setQuery} />
          <Filter label="Release" options={[ANY_RELEASE, ...desk.releases.map((release) => release.title)]} value={title} onChange={setTitle} />
          <Filter label="Audio" options={[ANY_AUDIO, ...desk.tables.formats.map(([name]) => name)]} value={format} onChange={setFormat} />
          <Filter label="Video" options={VIDEO_CHOICES} value={video} onChange={setVideo} />
        </div>
        <DataTable caption="Tracks" rows={rows} getKey={({ track }) => track.id} selectedKey={openId} columns={[
          { label: "Song", render: ({ track, release }) => <span className="ro-name"><Cover picture={release.cover} /><button type="button" aria-expanded={track.id === openId} onClick={() => setOpenId(track.id === openId ? undefined : track.id)}><strong>{track.name}</strong><small>{release.title}</small></button></span> },
          { label: "Arabic name", render: ({ track }) => <span lang="ar" dir="rtl">{track.nameAr}</span> },
          { label: "ISRC", isExtra: true, render: ({ track }) => <span className="ro-code">{track.isrc}</span> },
          { label: "Audio", isExtra: true, render: ({ track }) => track.format },
          { label: "Video", isExtra: true, render: ({ hasVideo }) => hasVideo ? <Clapperboard size={ICON_SIZE} strokeWidth={1.6} role="img" aria-label="Has a video" /> : <span className="ro-none">None</span> },
          { label: "Length", isNumber: true, render: ({ track }) => track.length },
        ]} />
        {!rows.length && <p className="ro-empty">Nothing matches {query ? `“${query}”` : "these filters"}.</p>}
      </div>
      {openId === NEW && <TrackForm onClose={() => setOpenId(undefined)} />}
      {open && <TrackForm key={open.track.id} track={open.track} releaseId={open.release.id} onClose={() => setOpenId(undefined)} />}
    </div>
  );
}
