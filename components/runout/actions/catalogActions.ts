import type { Artist, Release, Track } from "../catalog";
import { find, putItem, withEntry, type Desk } from "../desk";
import type { Change } from "../form";
import type { DeskAction } from "../reduceDesk";
import type { Video } from "../videos";
import { withOldVersions } from "./deliveryActions";

export type CatalogAction =
  /** Notes and papers stay inside the company, so saving them does not make the stores out of date. */
  | { type: "save-release"; release: Release; changes: Change[]; isInternal?: boolean }
  | { type: "delete-release"; id: string }
  | { type: "save-track"; releaseId: string; track: Track; changes: Change[] }
  | { type: "delete-track"; releaseId: string; trackId: string }
  | { type: "save-artist"; artist: Artist; changes: Change[] }
  | { type: "save-video"; video: Video; changes: Change[] }
  | { type: "import"; title: string; release?: Release; changes: Change[] };

function updateTracks(desk: Desk, releaseId: string, update: (tracks: Track[]) => Track[]): Desk {
  const releases = desk.releases.map((release) => (release.id === releaseId ? { ...release, tracks: update(release.tracks) } : release));
  return withOldVersions({ ...desk, releases }, releaseId);
}

export function reduceCatalog(desk: Desk, action: DeskAction): Desk {
  switch (action.type) {
    case "save-release": {
      const { release, changes, isInternal } = action;
      const isNew = !desk.releases.some(({ id }) => id === release.id);
      const saved = { ...desk, releases: putItem(desk.releases, release) };
      return withEntry(isInternal ? saved : withOldVersions(saved, release.id), { kind: isNew ? "Create" : "Edit", what: release.title, place: "Releases", changes });
    }
    case "delete-release": {
      const { title, upc } = find(desk.releases, action.id);
      return withEntry({ ...desk, releases: desk.releases.filter(({ id }) => id !== action.id) }, { kind: "Delete", what: title, place: "Releases", changes: [{ field: "Release", before: `${title}, ${upc}`, after: "Removed" }] });
    }
    case "save-track": {
      const { releaseId, track, changes } = action;
      const isNew = !find(desk.releases, releaseId).tracks.some(({ id }) => id === track.id);
      const saved = updateTracks(desk, releaseId, (tracks) => (isNew ? [...tracks, track] : putItem(tracks, track)));
      return withEntry(saved, { kind: isNew ? "Create" : "Edit", what: track.name, place: "Tracks", changes });
    }
    case "delete-track": {
      const { name, length } = find(find(desk.releases, action.releaseId).tracks, action.trackId);
      const saved = updateTracks(desk, action.releaseId, (tracks) => tracks.filter(({ id }) => id !== action.trackId));
      return withEntry(saved, { kind: "Delete", what: name, place: "Tracks", changes: [{ field: "Song", before: `${name}, ${length}`, after: "Removed" }] });
    }
    case "save-artist": {
      const { artist, changes } = action;
      const before = desk.artists.find(({ id }) => id === artist.id);
      const releases = desk.releases.map((release) => (release.artist === before?.name ? { ...release, artist: artist.name } : release));
      return withEntry({ ...desk, releases, artists: putItem(desk.artists, artist) }, { kind: before ? "Edit" : "Create", what: artist.name, place: "Artists", changes });
    }
    case "save-video":
      return withEntry({ ...desk, videos: putItem(desk.videos, action.video) }, { kind: "Edit", what: action.video.name, place: "Videos", changes: action.changes });
    case "import": {
      const releases = action.release ? putItem(desk.releases, action.release) : desk.releases;
      return withEntry({ ...desk, releases }, { kind: "Import", what: action.title, place: "Importer", changes: action.changes });
    }
    default:
      return desk;
  }
}
