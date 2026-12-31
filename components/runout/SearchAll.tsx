"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import type { Picture } from "./catalog";
import { Cover } from "./Cover";
import type { Desk } from "./desk";
import { useDesk } from "./DeskProvider";
import type { ViewId } from "./menu";
import { isMatch } from "./search";

interface Result {
  view: ViewId;
  id: string;
  name: string;
  detail: string;
  picture?: Picture;
}

const ICON_SIZE = 17;
const MAX_RESULTS = 6;

function getResults({ releases, artists }: Desk, query: string): Result[] {
  const found: Result[] = [
    ...artists.filter(({ name, nameAr, code }) => isMatch(query, name, nameAr, code)).map(({ id, name, picture }) => ({ view: "artists" as const, id, name, detail: "Artist", picture })),
    ...releases.filter(({ title, titleAr, upc }) => isMatch(query, title, titleAr, upc)).map(({ id, title, kind, cover }) => ({ view: "releases" as const, id, name: title, detail: kind, picture: cover })),
    ...releases.flatMap(({ title, cover, tracks }) => tracks.filter(({ name, nameAr, isrc }) => isMatch(query, name, nameAr, isrc)).map(({ id, name }) => ({ view: "tracks" as const, id, name, detail: `Song on ${title}`, picture: cover }))),
  ];
  return found.slice(0, MAX_RESULTS);
}

/** Finds a name in either language, or a code pasted from an email. */
export function SearchAll() {
  const { desk, openView } = useDesk();
  const [query, setQuery] = useState("");
  const results = query.trim() ? getResults(desk, query) : [];
  const handlePick = ({ view, id }: Result) => { openView(view, id); setQuery(""); };

  return (
    <search className="ro-search-all" onKeyDown={(event) => { if (event.key === "Escape") setQuery(""); }}>
      <label className="ro-search"><Search size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" /><input type="search" aria-label="Search everything" placeholder="Name or code" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      {query.trim() && (
        <ul aria-label="Results">
          {results.map((result) => <li key={result.view + result.id}><button type="button" onClick={() => handlePick(result)}><Cover picture={result.picture} /><span><strong>{result.name}</strong><small>{result.detail}</small></span></button></li>)}
          {!results.length && <li className="ro-small">Nothing matches “{query}”.</li>}
        </ul>
      )}
    </search>
  );
}
