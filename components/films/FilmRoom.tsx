"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { FILMS, getMedia, type Kind, KINDS, toClock } from "./films";
import { Player } from "./Player";

const PHONE_WIDTH = 900;

export function FilmRoom() {
  const top = useRef<HTMLDivElement>(null);
  const [filmId, setFilmId] = useState(FILMS[0].id);
  const [isPicked, setIsPicked] = useState(false);
  const [kind, setKind] = useState<Kind | "All">("All");
  const film = FILMS.find(({ id }) => id === filmId) ?? FILMS[0];
  const shown = FILMS.filter((item) => kind === "All" || item.kind === kind);

  function handlePick(id: string) {
    setFilmId(id);
    setIsPicked(true);
    if (window.innerWidth < PHONE_WIDTH) top.current?.scrollIntoView({ block: "start" });
  }

  function handleKind(name: Kind | "All", button: HTMLButtonElement) {
    setKind(name);
    button.scrollIntoView({ block: "nearest", inline: "center" });
  }

  return (
    <div className="vf-room" ref={top} id="films">
      <Player key={film.id} title={film.title} seconds={film.seconds} final={getMedia(film.id)} raw={film.hasRaw ? getMedia(film.id, "raw") : undefined} isStarted={isPicked} hasSafeArea />
      <div className="vf-side">
        <div className="vf-about" aria-live="polite">
          <h2 className="font-syne">{film.title}</h2>
          <p className="vf-meta">{film.kind}, {film.language}, {film.seconds} seconds</p>
          <p>{film.story}</p>
          <p className="vf-note">{film.note}</p>
        </div>
        <div className="vf-kinds" role="group" aria-label="Kind of film">
          {(["All", ...KINDS] as const).map((name) => <button key={name} type="button" aria-pressed={kind === name} onClick={(event) => handleKind(name, event.currentTarget)}>{name}</button>)}
        </div>
        <ul className="vf-shelf">
          {shown.map(({ id, title, seconds }) => (
            <li key={id}>
              <button type="button" aria-current={id === film.id || undefined} onClick={() => handlePick(id)} aria-label={`Play ${title}, ${seconds} seconds`}>
                <Image src={getMedia(id).poster} alt="" width={180} height={320} sizes="120px" />
                <span aria-hidden="true">{toClock(seconds)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
