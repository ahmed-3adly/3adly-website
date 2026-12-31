"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { toClock } from "./films";

interface Source { src: string; poster: string }

interface PlayerProps {
  title: string;
  seconds: number;
  final: Source;
  raw?: Source;
  /** Shows the raw clip and the film next to each other, on one timeline. */
  isSideBySide?: boolean;
  isStarted?: boolean;
  hasSafeArea?: boolean;
  marks?: { at: number; text: string }[];
  /** Text that stands beside the film. */
  children?: ReactNode;
}

const MAX_DRIFT = 0.12;
const CLIP_END = 0.05;

function pauseOthers(own: HTMLElement | null) {
  document.querySelectorAll<HTMLVideoElement>("video[data-film]").forEach((video) => {
    if (!own?.contains(video)) video.pause();
  });
}

export function Player({ title, seconds, final, raw, isSideBySide = false, isStarted = false, hasSafeArea = false, marks = [], children }: PlayerProps) {
  const root = useRef<HTMLDivElement>(null);
  const finalVideo = useRef<HTMLVideoElement>(null);
  const rawVideo = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isRaw, setIsRaw] = useState(false);
  const [isAreaShown, setIsAreaShown] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(seconds);

  const getLead = () => (isRaw && !isSideBySide ? rawVideo.current : finalVideo.current);

  useEffect(() => {
    if (isStarted) finalVideo.current?.play().catch(() => setIsPlaying(false));
  }, [isStarted]);

  function seek(video: HTMLVideoElement | null, to: number) {
    if (video) video.currentTime = Number.isFinite(video.duration) ? Math.min(to, video.duration - CLIP_END) : to;
  }

  function start() {
    getLead()?.play().catch(() => setIsPlaying(false));
  }

  function stop() {
    finalVideo.current?.pause();
    rawVideo.current?.pause();
  }

  function handleSeek(to: number) {
    seek(getLead(), to);
    if (isSideBySide) seek(rawVideo.current, to);
    setTime(to);
  }

  function handleTime(video: HTMLVideoElement) {
    if (video !== getLead()) return;
    setTime(video.currentTime);
    if (isSideBySide && rawVideo.current && !video.paused) follow(rawVideo.current, video.currentTime);
  }

  /** A film with sound can start seconds late, so the silent raw clip waits until the film really moves. */
  function follow(second: HTMLVideoElement, leadTime: number) {
    if (leadTime >= second.duration - CLIP_END) return;
    if (Math.abs(second.currentTime - leadTime) > MAX_DRIFT) seek(second, leadTime);
    if (second.paused && leadTime > time) second.play().catch(() => second.pause());
  }

  function handleVersion(isNextRaw: boolean) {
    if (isNextRaw === isRaw) return;
    const [now, next] = isNextRaw ? [finalVideo.current, rawVideo.current] : [rawVideo.current, finalVideo.current];
    if (!now || !next) return;
    const wasPlaying = !now.paused;
    now.pause();
    seek(next, now.currentTime);
    setIsRaw(isNextRaw);
    if (Number.isFinite(next.duration)) setLength(next.duration);
    if (wasPlaying) next.play().catch(() => setIsPlaying(false));
  }

  const shared = {
    playsInline: true,
    preload: "metadata" as const,
    "data-film": true,
    onPlay: () => { pauseOthers(root.current); setIsPlaying(true); },
    onEnded: () => setIsPlaying(false),
  };
  const isLead = (video: HTMLVideoElement) => video === getLead();

  return (
    <div ref={root} className="vf-player" data-side={isSideBySide || undefined} data-wide={children ? true : undefined}>
      <div>
        {raw && !isSideBySide && (
          <div className="vf-switch" role="group" aria-label="Version">
            <button type="button" aria-pressed={!isRaw} onClick={() => handleVersion(false)}>Film</button>
            <button type="button" aria-pressed={isRaw} onClick={() => handleVersion(true)}>Raw clip</button>
          </div>
        )}
        <div className="vf-screens">
          {raw && (
            <figure data-off={(!isSideBySide && !isRaw) || undefined}>
              <video ref={rawVideo} {...shared} src={raw.src} poster={raw.poster} muted={isSideBySide || isMuted} onTimeUpdate={(e) => handleTime(e.currentTarget)} onPause={(e) => { if (isLead(e.currentTarget)) setIsPlaying(false); }} aria-label={`${title}, raw clip`} />
              {isSideBySide && <figcaption>Raw clip</figcaption>}
            </figure>
          )}
          <figure data-off={(!isSideBySide && isRaw) || undefined}>
            <video ref={finalVideo} {...shared} src={final.src} poster={final.poster} muted={isMuted} onLoadedMetadata={(e) => setLength(e.currentTarget.duration)} onTimeUpdate={(e) => handleTime(e.currentTarget)} onPause={(e) => { if (isLead(e.currentTarget)) setIsPlaying(false); }} aria-label={`${title}, film`} />
            {isSideBySide && <figcaption>Film</figcaption>}
          </figure>
          {isAreaShown && <span className="vf-area" aria-hidden="true" />}
          <button type="button" className="vf-big-play" data-playing={isPlaying || undefined} onClick={isPlaying ? stop : start} aria-label={`${isPlaying ? "Pause" : "Play"} ${title}`}>
            {!isPlaying && <Play size={28} aria-hidden="true" />}
          </button>
        </div>
        <div className="vf-controls">
          <button type="button" onClick={isPlaying ? stop : start} aria-label={isPlaying ? "Pause" : "Play"}>{isPlaying ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}</button>
          <div className="vf-track">
            <input type="range" min={0} max={length} step={0.1} value={Math.min(time, length)} onChange={(e) => handleSeek(Number(e.target.value))} aria-label={`Time in ${title}`} aria-valuetext={`${toClock(time)} of ${toClock(length)}`} style={{ "--done": time / length } as React.CSSProperties} />
            {marks.map(({ at, text }) => <i key={at} style={{ "--at": at / length } as React.CSSProperties} title={text} />)}
          </div>
          <span className="vf-time">{toClock(time)} / {toClock(length)}</span>
          <button type="button" onClick={() => setIsMuted(!isMuted)} aria-pressed={isMuted} aria-label="Sound off">{isMuted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}</button>
        </div>
        {hasSafeArea && <button type="button" className="vf-area-switch" aria-pressed={isAreaShown} onClick={() => setIsAreaShown(!isAreaShown)}>{isAreaShown ? "Hide" : "Show"} the area that app buttons leave free</button>}
      </div>
      {children && (
        <div className="vf-beside">
          {marks.length > 0 && (
            <ol className="vf-marks">
              {marks.map(({ at, text }) => <li key={at}><button type="button" onClick={() => { handleSeek(at - 1); start(); }} data-passed={time >= at || undefined}><span>{toClock(at)}</span>{text}</button></li>)}
            </ol>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
