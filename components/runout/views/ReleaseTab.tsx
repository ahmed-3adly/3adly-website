"use client";

import { Plus } from "lucide-react";

import type { Release } from "../catalog";
import { DataTable } from "../DataTable";
import type { Delivery } from "../deliveries";
import { useDesk } from "../DeskProvider";
import { Ring } from "../Ring";
import { NotesTab } from "./NotesTab";
import { OwnersTab } from "./OwnersTab";
import { PapersTab } from "./PapersTab";
import { VideoGrid } from "./VideoGrid";

export const RELEASE_TABS = ["Songs", "Videos", "Stores", "Owners", "Papers", "Notes"] as const;
export type ReleaseTabName = (typeof RELEASE_TABS)[number];

interface ReleaseTabProps {
  name: ReleaseTabName;
  release: Release;
  deliveries: Delivery[];
  onTrack: (trackId?: string) => void;
  onSend: () => void;
}

const ICON_SIZE = 17;

export function ReleaseTab({ name, release, deliveries, onTrack, onSend }: ReleaseTabProps) {
  const { desk, openView } = useDesk();
  switch (name) {
    case "Songs":
      return (
        <>
          {release.tracks.length > 0 && <DataTable caption="Songs" rows={release.tracks} getKey={({ id }) => id} columns={[
            { label: "Song", render: (track) => <span className="ro-name"><button type="button" onClick={() => onTrack(track.id)}><strong>{track.name}</strong></button></span> },
            { label: "Arabic name", render: ({ nameAr }) => <span lang="ar" dir="rtl">{nameAr}</span> },
            { label: "ISRC", isExtra: true, render: ({ isrc }) => <span className="ro-code">{isrc}</span> },
            { label: "Length", isNumber: true, render: ({ length }) => length },
          ]} />}
          {!release.tracks.length && <p className="ro-empty">No songs yet. A store needs at least one.</p>}
          <button type="button" className="ro-add" onClick={() => onTrack()}><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add a song</button>
        </>
      );
    case "Videos": {
      const videos = desk.videos.filter(({ releaseId }) => releaseId === release.id);
      return videos.length ? <VideoGrid videos={videos} /> : <p className="ro-empty">No videos on this release.</p>;
    }
    case "Stores":
      return deliveries.length ? (
        <DataTable caption="Stores" rows={deliveries} getKey={({ id }) => id} columns={[
          { label: "Store", render: ({ id, store }) => <span className="ro-name"><button type="button" onClick={() => openView("deliveries", id)}><strong>{store}</strong></button></span> },
          { label: "Territory", render: ({ territory }) => territory },
          { label: "Sent", isExtra: true, render: ({ when }) => when },
          { label: "Status", render: ({ status }) => <Ring status={status} /> },
        ]} />
      ) : <p className="ro-empty">Not in any store yet. <button type="button" className="ro-link" onClick={onSend}>Send it</button></p>;
    case "Owners": return <OwnersTab release={release} />;
    case "Papers": return <PapersTab release={release} />;
    case "Notes": return <NotesTab release={release} />;
  }
}
