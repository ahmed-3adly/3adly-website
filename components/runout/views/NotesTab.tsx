"use client";

import { useId, useState, type FormEvent } from "react";

import { YOU } from "../audit";
import type { Release } from "../catalog";
import { JUST_NOW } from "../desk";
import { useDesk } from "../DeskProvider";

export function NotesTab({ release }: { release: Release }) {
  const { dispatch } = useDesk();
  const [text, setText] = useState("");
  const id = useId();
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    dispatch({ type: "save-release", release: { ...release, notes: [{ text: text.trim(), who: YOU, when: JUST_NOW }, ...release.notes] }, changes: [{ field: "Note", before: "Empty", after: text.trim() }], isInternal: true });
    setText("");
  };

  return (
    <>
      <form className="ro-note-form" onSubmit={handleSubmit}>
        <div className="ro-input"><label htmlFor={id}>New note</label><textarea id={id} rows={2} value={text} onChange={(event) => setText(event.target.value)} /></div>
        <button type="submit" className="ro-button" disabled={!text.trim()}>Add note</button>
      </form>
      <ul className="ro-notes">{release.notes.map((note) => <li key={note.text + note.when}><p>{note.text}</p><small>{note.who}, {note.when}</small></li>)}</ul>
      {!release.notes.length && <p className="ro-empty">No notes yet. Only your team sees them.</p>}
    </>
  );
}
