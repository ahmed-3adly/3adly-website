"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface LoopProps {
  src: string;
  poster: string;
  label: string;
}

const VISIBLE_SHARE = 0.35;

/** A silent clip that plays only while it is on screen, and that anyone can stop. */
export function Loop({ src, poster, label }: LoopProps) {
  const video = useRef<HTMLVideoElement>(null);
  const isStopped = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    isStopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) clip.pause();
      else if (!isStopped.current) clip.play().catch(() => setIsPlaying(false));
    }, { threshold: VISIBLE_SHARE });
    observer.observe(clip);
    return () => observer.disconnect();
  }, []);

  function handleToggle() {
    const clip = video.current;
    if (!clip) return;
    isStopped.current = !clip.paused;
    if (clip.paused) clip.play().catch(() => setIsPlaying(false));
    else clip.pause();
  }

  return (
    <button type="button" className="vf-loop" onClick={handleToggle} aria-label={`${isPlaying ? "Stop" : "Play"} the clip: ${label}`}>
      <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} />
      <span aria-hidden="true">{isPlaying ? <Pause size={16} /> : <Play size={16} />}</span>
    </button>
  );
}
