import { useState } from "react";
import { Search } from "lucide-react";

import { BOOKS } from "./books";
import type { Campus } from "./useCampus";

/** A book leads to its shelf on the floor plan. When every copy is out, the student can wait in line. */
export function BookSearch({ campus }: { campus: Campus }) {
  const [text, setText] = useState("");
  const { heldBooks, setHeldBooks } = campus;
  const query = text.trim().toLowerCase();
  const found = query ? BOOKS.filter(({ name, by }) => `${name} ${by}`.toLowerCase().includes(query)) : BOOKS.slice(0, 3);
  return (
    <>
      <label className="cp-search"><Search size={18} aria-hidden="true" /><input type="search" value={text} placeholder="Book or writer" aria-label="Search books" onChange={(event) => setText(event.target.value)} /></label>
      {found.length === 0 && <p className="cp-empty">Not in this library. Ask the desk to bring it from another one.</p>}
      <ul className="cp-books">
        {found.map(({ id, name, by, shelf, room, free }) => {
          const isHeld = heldBooks.includes(id);
          return <li key={id}><p><strong>{name}</strong><small>{by}. {free > 0 ? `${free} free, shelf ${shelf}` : isHeld ? "You are first in line" : "All copies are out"}</small></p>{free > 0 ? <button type="button" className="cp-small" aria-label={`Find ${name}`} onClick={() => campus.open("floor", `library/${room}`)}>Find</button> : <button type="button" className="cp-small" aria-pressed={isHeld} aria-label={`Wait for ${name}`} onClick={() => setHeldBooks(isHeld ? heldBooks.filter((book) => book !== id) : [...heldBooks, id])}>{isHeld ? "Leave" : "Wait"}</button>}</li>;
        })}
      </ul>
    </>
  );
}
