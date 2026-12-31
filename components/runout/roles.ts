export interface RoleName {
  role: string;
  /** What each store calls this job. */
  inStores: Record<string, string>;
}

export const ROLE_NAMES: RoleName[] = [
  { role: "Songwriter", inStores: { "Apple Music": "Lyrics", Spotify: "Lyricist", Anghami: "Writer", Deezer: "Author" } },
  { role: "Composer", inStores: { "Apple Music": "Composer", Spotify: "Composer", Anghami: "Composer", Deezer: "Composer" } },
  { role: "Arranger", inStores: { "Apple Music": "Arranger", Spotify: "Arranger", Anghami: "Arranged by", Deezer: "" } },
  { role: "Producer", inStores: { "Apple Music": "Producer", Spotify: "Recording and production", Anghami: "Producer", Deezer: "Producer" } },
  { role: "Guest artist", inStores: { "Apple Music": "Featuring", Spotify: "Featured artist", Anghami: "With", Deezer: "" } },
];
