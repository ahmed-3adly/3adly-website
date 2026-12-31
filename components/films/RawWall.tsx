"use client";

import { Play, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { RAW_CLIPS } from "./content";
import { getMedia } from "./films";

export function RawWall() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <ul className="vf-wall">
      {RAW_CLIPS.map(({ id, title, note }) => {
        const { src, poster } = getMedia(id, "raw");
        const isOpen = id === openId;
        return (
          <li key={id}>
            <div>
              {isOpen
                ? <video src={src} poster={poster} autoPlay muted playsInline data-film onPlay={(e) => document.querySelectorAll<HTMLVideoElement>("video[data-film]").forEach((video) => { if (video !== e.currentTarget) video.pause(); })} onEnded={() => setOpenId(null)} aria-label={`${title}, raw clip without sound`} />
                : <Image src={poster} alt="" width={360} height={640} sizes="(min-width: 1024px) 200px, 45vw" />}
              <button type="button" onClick={() => setOpenId(isOpen ? null : id)} aria-label={`${isOpen ? "Close" : "Play"} the raw clip of ${title}`}>{isOpen ? <X size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}</button>
            </div>
            <h3 className="font-syne">{title}</h3>
            <p>{note}</p>
          </li>
        );
      })}
    </ul>
  );
}
