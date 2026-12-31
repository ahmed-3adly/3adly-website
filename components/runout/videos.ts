import { toIsrc } from "./codes";

export interface Video {
  id: string;
  name: string;
  kind: string;
  releaseId: string;
  trackId: string;
  isrc: string;
  src: string;
  poster: string;
}

const FIRST_VIDEO_SERIAL = 90001;

function toVideo(id: string, name: string, kind: string, releaseId: string, trackId: string, index: number): Video {
  return { id, name, kind, releaseId, trackId, isrc: toIsrc(FIRST_VIDEO_SERIAL + index), src: `/work/runout/clip-${id}.mp4`, poster: `/work/runout/clip-${id}.webp` };
}

/** Silent clips made for this page from the public domain posters and photos. No film footage is used. */
export const VIDEOS: Video[] = [
  toVideo("mamnou", "Mamnoua El Hob", "Moving cover", "mamnou", "mamnou-2", 0),
  toVideo("asmar", "Asmar Malak Rouhi", "Visualizer", "asmar", "asmar-1", 1),
  toVideo("gharam", "Layali El Ons Fi Vienna", "Moving cover", "gharam", "gharam-1", 2),
  toVideo("dalili", "Ana Alby Dalili", "Visualizer", "dalili", "dalili-1", 3),
  toVideo("warda", "El Warda El Beida", "Moving cover", "warda", "warda-1", 4),
  toVideo("mesafer", "Ya Mesafer Wahdak", "Visualizer", "mamnou", "mamnou-1", 5),
];
