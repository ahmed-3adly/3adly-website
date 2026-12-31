"use client";

import { useState } from "react";
import Image from "next/image";
import { Pencil, Plus } from "lucide-react";

import { useDesk } from "../DeskProvider";
import { Panel } from "../Panel";
import { ReleaseName } from "../ReleaseName";
import { isMatch } from "../search";
import { SearchBox } from "../SearchBox";
import { ViewHead } from "../ViewHead";
import { ArtistForm } from "./ArtistForm";

const CARD_SIZES = "(max-width: 640px) 45vw, 260px";
const NEW = "new";
const ICON_SIZE = 17;

export function ArtistsView({ itemId }: { itemId?: string }) {
  const { desk, openView } = useDesk();
  const [openId, setOpenId] = useState<string | undefined>(itemId);
  const [isEditing, setIsEditing] = useState(false);
  const [query, setQuery] = useState("");
  const open = desk.artists.find(({ id }) => id === openId);
  const releases = desk.releases.filter(({ artist }) => artist === open?.name);
  const show = (id?: string) => { setOpenId(id); setIsEditing(false); };

  return (
    <div className="ro-view" data-open={Boolean(openId)}>
      <div className="ro-list">
        <ViewHead title="Artists" note="One page for each artist, with the fields your team added.">
          <SearchBox label="Search artists" value={query} onChange={setQuery} />
          <button type="button" className="ro-button" onClick={() => show(NEW)}><Plus size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Add artist</button>
        </ViewHead>
        <ul className="ro-artists">
          {desk.artists.filter(({ name, nameAr, code }) => isMatch(query, name, nameAr, code)).map(({ id, name, nameAr, picture }) => (
            <li key={id}>
              <button type="button" aria-expanded={id === openId} onClick={() => show(id === openId ? undefined : id)}>
                {picture ? <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes={CARD_SIZES} /> : <span className="ro-no-photo" aria-hidden="true">{name[0]}</span>}
                <strong>{name}</strong><span lang="ar" dir="rtl">{nameAr}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {openId === NEW && <ArtistForm onClose={() => show()} />}
      {open && isEditing && <ArtistForm key={open.id} artist={open} onClose={() => setIsEditing(false)} />}
      {open && !isEditing && (
        <Panel title={open.name} note={open.nameAr} onClose={() => show()}>
          {open.picture && <Image className="ro-poster" src={open.picture.src} alt={open.picture.alt} width={open.picture.width} height={open.picture.height} sizes="340px" />}
          <button type="button" className="ro-button" data-quiet onClick={() => setIsEditing(true)}><Pencil size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />Edit</button>
          <dl className="ro-facts">
            <div><dt>Artist code</dt><dd>{open.code}</dd></div>
            <div><dt>Country</dt><dd>{open.country}</dd></div>
            {desk.fields.filter(({ entity }) => entity === "Artists").map(({ id, name }) => <div key={id}><dt>{name}</dt><dd>{open.custom[id] ?? "Empty"}</dd></div>)}
          </dl>
          <section>
            <h5>Releases</h5>
            {releases.length ? <ul className="ro-stores">{releases.map((release) => <li key={release.id}><ReleaseName release={release} onOpen={() => openView("releases", release.id)} /></li>)}</ul> : <p>No release yet.</p>}
          </section>
        </Panel>
      )}
    </div>
  );
}
