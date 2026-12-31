export type ListId = "kinds" | "genres" | "rights" | "videoKinds";

export interface SharedList {
  name: string;
  /** Where people meet this list. */
  usedIn: string;
  options: string[];
}

export type Lists = Record<ListId, SharedList>;

export const LISTS: Lists = {
  genres: { name: "Genre", usedIn: "releases", options: ["Film songs", "Tarab", "Classical", "Folk", "Instrumental", "Pop"] },
  kinds: { name: "Release type", usedIn: "releases", options: ["Album", "Single", "Live"] },
  rights: { name: "Rights", usedIn: "releases", options: ["Produce and distribute", "Distribute only", "Publishing only"] },
  videoKinds: { name: "Video type", usedIn: "videos", options: ["Moving cover", "Visualizer", "Video clip", "Lyric video", "Concert", "Interview"] },
};
