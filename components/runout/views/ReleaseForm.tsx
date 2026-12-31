"use client";

import { useState } from "react";

import type { Release } from "../catalog";
import { getFreeUpc, getUpcProblem } from "../codes";
import { getNewId } from "../desk";
import { useDesk } from "../DeskProvider";
import { pickCustom, toFormFields, type Change, type FormField, type FormValues } from "../form";
import { Panel } from "../Panel";
import { RecordForm } from "../RecordForm";
import { CoverPicker } from "./CoverPicker";

interface ReleaseFormProps {
  /** Empty for a new release. */
  release?: Release;
  onSaved: (id: string) => void;
  onClose: () => void;
}

export function ReleaseForm({ release, onSaved, onClose }: ReleaseFormProps) {
  const { desk, dispatch } = useDesk();
  const [cover, setCover] = useState(release?.cover);
  const [coverChange, setCoverChange] = useState<Change[]>([]);
  const usedCodes = desk.releases.filter(({ id }) => id !== release?.id).map(({ upc }) => upc);
  const { kinds, genres, rights } = desk.lists;
  const artists = desk.artists.map(({ name }) => name);
  const fields: FormField[] = [
    { id: "title", label: "English name", isRequired: true },
    { id: "titleAr", label: "Arabic name", isRequired: true, isArabic: true },
    { id: "artist", label: "Artist", options: artists },
    { id: "kind", label: "Type", options: kinds.options },
    { id: "genre", label: "Genre", options: genres.options },
    { id: "rights", label: "Rights", options: rights.options },
    { id: "date", label: "Release date", type: "date", isRequired: true },
    { id: "upc", label: "Release code (UPC)", isRequired: true, help: "13 digits. We check it before it leaves.", suggestion: { label: "Use the next free code", value: getFreeUpc(usedCodes) }, check: (value) => getUpcProblem(value, usedCodes) },
    ...toFormFields(desk.fields, "Releases"),
  ];
  const first: FormValues = release
    ? { title: release.title, titleAr: release.titleAr, artist: release.artist, kind: release.kind, genre: release.genre, rights: release.rights, date: release.date, upc: release.upc, ...release.custom }
    : { artist: artists[0], kind: kinds.options[0], genre: genres.options[0], rights: rights.options[0] };

  const handleSave = (values: FormValues, changes: Change[]) => {
    if (!changes.length) return onClose();
    const { title, titleAr, artist, kind, genre, date, upc } = values;
    const saved: Release = { id: release?.id ?? getNewId(desk), title, titleAr, artist, kind, genre, rights: values.rights, date, upc, cover, tracks: release?.tracks ?? [], owners: release?.owners ?? [], documents: release?.documents ?? [], notes: release?.notes ?? [], custom: pickCustom(values, desk.fields, "Releases") };
    dispatch({ type: "save-release", release: saved, changes });
    onSaved(saved.id);
  };

  return (
    <Panel title={release ? `Edit ${release.title}` : "Add a release"} note={release ? "Stores keep the old version until you send the update." : "You can add songs after you save."} onClose={onClose}>
      <RecordForm fields={fields} first={first} saveLabel={release ? "Save changes" : "Add release"} otherChanges={coverChange} onSave={handleSave} onCancel={onClose}>
        <CoverPicker picture={cover} onPick={(picture, name) => { setCover(picture); setCoverChange([{ field: "Cover", before: release?.cover ? "Old cover" : "Empty", after: name }]); }} />
      </RecordForm>
    </Panel>
  );
}
