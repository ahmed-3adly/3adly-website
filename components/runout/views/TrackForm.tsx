"use client";

import type { Track } from "../catalog";
import { AskDelete } from "../AskDelete";
import { getFreeIsrc, getIsrcProblem } from "../codes";
import { getNewId, getSongCodes } from "../desk";
import { useDesk } from "../DeskProvider";
import { pickCustom, toFormFields, type Change, type FormField, type FormValues } from "../form";
import { Panel } from "../Panel";
import { RecordForm } from "../RecordForm";

interface TrackFormProps {
  /** Empty for a new song. */
  track?: Track;
  /** Empty when the person still has to choose the release. */
  releaseId?: string;
  onClose: () => void;
}

const LENGTH = /^\d{1,2}:[0-5]\d$/;

export function TrackForm({ track, releaseId, onClose }: TrackFormProps) {
  const { desk, dispatch } = useDesk();
  const usedCodes = getSongCodes(desk).filter((code) => code !== track?.isrc);
  const formats = desk.tables.formats.map(([name]) => name);
  const titles = desk.releases.map(({ title }) => title);
  const release = desk.releases.find(({ id }) => id === releaseId);
  const fields: FormField[] = [
    ...(release ? [] : [{ id: "release", label: "Release", options: titles }]),
    { id: "name", label: "English name", isRequired: true },
    { id: "nameAr", label: "Arabic name", isRequired: true, isArabic: true },
    { id: "length", label: "Length", isRequired: true, help: "Minutes and seconds, like 4:09.", check: (value) => (LENGTH.test(value) ? null : "Write it as minutes and seconds, like 4:09.") },
    { id: "isrc", label: "Song code (ISRC)", isRequired: true, suggestion: { label: "Use the next free code", value: getFreeIsrc(usedCodes) }, check: (value) => getIsrcProblem(value, usedCodes) },
    { id: "format", label: "Audio", options: formats },
    ...toFormFields(desk.fields, "Tracks"),
  ];
  const first: FormValues = track ? { name: track.name, nameAr: track.nameAr, length: track.length, isrc: track.isrc, format: track.format, ...track.custom } : { release: titles[0], format: formats[0] };

  const handleSave = (values: FormValues, changes: Change[]) => {
    const target = release ?? desk.releases.find(({ title }) => title === values.release);
    if (!target) return;
    const { name, nameAr, length, isrc, format } = values;
    if (changes.length) dispatch({ type: "save-track", releaseId: target.id, track: { id: track?.id ?? getNewId(desk), name, nameAr, length, isrc, format, custom: pickCustom(values, desk.fields, "Tracks") }, changes });
    onClose();
  };

  return (
    <Panel title={track ? `Edit ${track.name}` : "Add a song"} note={release ? `On ${release.title}` : "Choose the release it belongs to."} onClose={onClose}>
      <RecordForm fields={fields} first={first} saveLabel={track ? "Save changes" : "Add song"} onSave={handleSave} onCancel={onClose} />
      {track && release && <AskDelete label="Delete this song" confirm="Delete song" warning={`It leaves ${release.title}. Stores keep it until you send the update.`} onConfirm={() => { dispatch({ type: "delete-track", releaseId: release.id, trackId: track.id }); onClose(); }} />}
    </Panel>
  );
}
