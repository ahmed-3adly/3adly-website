"use client";

import type { Artist } from "../catalog";
import { getNewId } from "../desk";
import { useDesk } from "../DeskProvider";
import { pickCustom, toFormFields, type Change, type FormField, type FormValues } from "../form";
import { Panel } from "../Panel";
import { RecordForm } from "../RecordForm";

interface ArtistFormProps {
  /** Empty for a new artist. */
  artist?: Artist;
  onClose: () => void;
}

const FIRST_NEW_CODE = 10300;

export function ArtistForm({ artist, onClose }: ArtistFormProps) {
  const { desk, dispatch } = useDesk();
  const others = desk.artists.filter(({ id }) => id !== artist?.id);
  const fields: FormField[] = [
    { id: "name", label: "English name", isRequired: true, check: (value) => (others.some(({ name }) => name.toLowerCase() === value.toLowerCase()) ? "This artist is already here." : null) },
    { id: "nameAr", label: "Arabic name", isRequired: true, isArabic: true },
    { id: "country", label: "Country", isRequired: true },
    ...toFormFields(desk.fields, "Artists"),
  ];
  const handleSave = (values: FormValues, changes: Change[]) => {
    const { name, nameAr, country } = values;
    if (changes.length) dispatch({ type: "save-artist", artist: { id: artist?.id ?? getNewId(desk), code: artist?.code ?? String(FIRST_NEW_CODE + desk.artists.length), picture: artist?.picture, name, nameAr, country, custom: pickCustom(values, desk.fields, "Artists") }, changes });
    onClose();
  };

  return (
    <Panel title={artist ? `Edit ${artist.name}` : "Add an artist"} note={artist ? "A new name shows on every release." : "The code is made for you."} onClose={onClose}>
      <RecordForm fields={fields} first={artist ? { name: artist.name, nameAr: artist.nameAr, country: artist.country, ...artist.custom } : {}} saveLabel={artist ? "Save changes" : "Add artist"} onSave={handleSave} onCancel={onClose} />
    </Panel>
  );
}
