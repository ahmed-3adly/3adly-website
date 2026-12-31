"use client";

import type { ChangeEvent } from "react";
import { FileText, Paperclip, X } from "lucide-react";

import type { Release } from "../catalog";
import { useDesk } from "../DeskProvider";

const ICON_SIZE = 17;

export function PapersTab({ release }: { release: Release }) {
  const { dispatch } = useDesk();
  const save = (documents: string[], before: string, after: string) => dispatch({ type: "save-release", release: { ...release, documents }, changes: [{ field: "Papers", before, after }], isInternal: true });
  const handleAdd = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && !release.documents.includes(file.name)) save([...release.documents, file.name], "Empty", file.name);
    event.target.value = "";
  };

  return (
    <>
      <ul className="ro-papers">
        {release.documents.map((name) => (
          <li key={name}><FileText size={ICON_SIZE} strokeWidth={1.6} aria-hidden="true" /><span>{name}</span><button type="button" className="ro-icon" aria-label={`Remove ${name}`} onClick={() => save(release.documents.filter((item) => item !== name), name, "Removed")}><X size={ICON_SIZE} strokeWidth={1.75} /></button></li>
        ))}
      </ul>
      {!release.documents.length && <p className="ro-empty">No papers yet. Contracts, words and shares go here.</p>}
      <label className="ro-add"><Paperclip size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add a paper<input type="file" onChange={handleAdd} /></label>
    </>
  );
}
