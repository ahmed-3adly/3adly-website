"use client";

import { useState } from "react";

import type { Video } from "../videos";
import { VideoCard } from "./VideoCard";

interface VideoGridProps {
  videos: Video[];
  picking?: { ids: string[]; onPick: (ids: string[]) => void };
  onEdit?: (video: Video) => void;
}

export function VideoGrid({ videos, picking, onEdit }: VideoGridProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const togglePick = (id: string) => picking?.onPick(picking.ids.includes(id) ? picking.ids.filter((item) => item !== id) : [...picking.ids, id]);

  return (
    <ul className="ro-videos">
      {videos.map((video) => <VideoCard key={video.id} video={video} isPlaying={video.id === playingId} isPicked={picking?.ids.includes(video.id)} onPlay={() => setPlayingId(video.id)} onPick={picking && (() => togglePick(video.id))} onEdit={onEdit && (() => onEdit(video))} />)}
    </ul>
  );
}
