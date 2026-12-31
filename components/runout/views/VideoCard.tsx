"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy, Pencil, Play } from "lucide-react";

import { find } from "../desk";
import { useDesk } from "../DeskProvider";
import type { Video } from "../videos";

interface VideoCardProps {
  video: Video;
  isPlaying: boolean;
  isPicked?: boolean;
  onPlay: () => void;
  onPick?: () => void;
  onEdit?: () => void;
}

const FRAME = { width: 960, height: 540 };
const SMALL_ICON = 15;
const PLAY_ICON = 20;

/** The play button disappears when it is pressed, so the keyboard moves to the player. */
function focusPlayer(player: HTMLVideoElement | null) {
  player?.focus({ preventScroll: true });
}

export function VideoCard({ video, isPlaying, isPicked = false, onPlay, onPick, onEdit }: VideoCardProps) {
  const { desk } = useDesk();
  const [copied, setCopied] = useState<string | null>(null);
  const { name, kind, isrc, src, poster } = video;
  const release = find(desk.releases, video.releaseId);
  const track = release.tracks.find(({ id }) => id === video.trackId);
  const codes = [["Video", isrc], ["Song", track?.isrc ?? "No song"], ["Release", release.upc]];
  const handleCopy = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopied(code);
  };

  return (
    <li className="ro-video" data-picked={isPicked}>
      <div className="ro-video-frame">
        {isPlaying
          ? <video ref={focusPlayer} src={src} poster={poster} controls autoPlay loop muted playsInline aria-label={`${name}, ${kind}`} />
          : <button type="button" aria-label={`Play ${name}`} onClick={onPlay}><Image src={poster} alt="" {...FRAME} sizes="(max-width: 640px) 90vw, 320px" /><span><Play size={PLAY_ICON} strokeWidth={0} fill="currentColor" aria-hidden="true" /></span></button>}
        {onPick && !isPlaying && <label><input type="checkbox" aria-label={`Select ${name}`} checked={isPicked} onChange={onPick} /></label>}
      </div>
      <div className="ro-video-name">
        <p><strong>{name}</strong><small>{kind}, {release.artist}</small></p>
        {onEdit && <button type="button" className="ro-icon" aria-label={`Edit ${name}`} onClick={onEdit}><Pencil size={SMALL_ICON} strokeWidth={1.75} /></button>}
      </div>
      <details>
        <summary>Codes</summary>
        <dl>{codes.map(([label, code]) => <div key={label}><dt>{label}</dt><dd className="ro-code">{code}</dd><button type="button" className="ro-icon" aria-label={copied === code ? `${label} code copied` : `Copy ${label.toLowerCase()} code`} onClick={() => handleCopy(code)}>{copied === code ? <Check size={SMALL_ICON} strokeWidth={2} /> : <Copy size={SMALL_ICON} strokeWidth={1.75} />}</button></div>)}</dl>
      </details>
    </li>
  );
}
