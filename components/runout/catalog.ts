import { toIsrc, toUpc } from "./codes";

export interface Picture {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Values of the fields a team added, by field id. */
export type CustomValues = Record<string, string>;

export interface Artist {
  id: string;
  name: string;
  nameAr: string;
  code: string;
  country: string;
  picture?: Picture;
  custom: CustomValues;
}

export interface Track {
  id: string;
  name: string;
  nameAr: string;
  isrc: string;
  length: string;
  format: string;
  custom: CustomValues;
}

export interface Share {
  owner: string;
  percent: number;
  territory: string;
}

export interface Note {
  text: string;
  who: string;
  when: string;
}

export interface Release {
  id: string;
  title: string;
  titleAr: string;
  artist: string;
  kind: string;
  genre: string;
  rights: string;
  upc: string;
  /** Year-month-day, the way date inputs want it. */
  date: string;
  cover?: Picture;
  tracks: Track[];
  owners: Share[];
  documents: string[];
  notes: Note[];
  custom: CustomValues;
}

const PORTRAIT = { width: 640, height: 800 };
const SECONDS_IN_MINUTE = 60;
const dates = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function toPortrait(id: string, name: string): Picture {
  return { src: `/work/runout/artist-${id}.webp`, alt: `Photo of ${name}`, ...PORTRAIT };
}

function toTracks(id: string, firstSerial: number, format: string, songs: [name: string, nameAr: string, length: string][]): Track[] {
  return songs.map(([name, nameAr, length], index) => ({ id: `${id}-${index + 1}`, name, nameAr, length, format, isrc: toIsrc(firstSerial + index), custom: {} }));
}

const SHARED: Share[] = [{ owner: "Sample Records", percent: 70, territory: "Worldwide" }, { owner: "Sample Publishing", percent: 30, territory: "Worldwide" }];
const OWNED: Share[] = [{ owner: "Sample Records", percent: 100, territory: "Worldwide" }];
const FULL_RIGHTS = "Produce and distribute";

/** The desk's own "Artist manager" field, filled with a sample name. */
const MANAGED: CustomValues = { f2: "Omar K." };

export const ARTISTS: Artist[] = [
  { id: "wahab", name: "Mohammed Abdel Wahab", nameAr: "محمد عبد الوهاب", code: "10214", country: "Egypt", picture: toPortrait("wahab", "Mohammed Abdel Wahab"), custom: MANAGED },
  { id: "asmahan", name: "Asmahan", nameAr: "أسمهان", code: "10220", country: "Syria and Egypt", picture: toPortrait("asmahan", "Asmahan"), custom: MANAGED },
  { id: "laila", name: "Laila Mourad", nameAr: "ليلى مراد", code: "10231", country: "Egypt", picture: toPortrait("laila", "Laila Mourad"), custom: MANAGED },
  { id: "mounira", name: "Mounira El Mahdeya", nameAr: "منيرة المهدية", code: "10246", country: "Egypt", picture: toPortrait("mounira", "Mounira El Mahdeya"), custom: MANAGED },
  { id: "fathiyya", name: "Fathiyya Ahmed", nameAr: "فتحية أحمد", code: "10252", country: "Egypt", picture: toPortrait("fathiyya", "Fathiyya Ahmed"), custom: MANAGED },
  { id: "salama", name: "Salama Hegazi", nameAr: "سلامة حجازي", code: "10259", country: "Egypt", picture: toPortrait("salama", "Salama Hegazi"), custom: MANAGED },
];

/** Real songs, checked against encyclopedia articles. Codes, dates, lengths, owners and papers are samples. */
export const RELEASES: Release[] = [
  { id: "warda", title: "El Warda El Beida", titleAr: "الوردة البيضاء", artist: "Mohammed Abdel Wahab", kind: "Album", genre: "Film songs", rights: FULL_RIGHTS, upc: toUpc(9), date: "2026-06-12", cover: { src: "/work/runout/cover-warda.webp", width: 623, height: 900, alt: "Poster of the film El Warda El Beida, 1933" }, tracks: toTracks("warda", 11, "Dolby Atmos", [["Ya Wardet El Hob El Safi", "يا وردة الحب الصافي", "6:12"], ["Gafnoho Allam El Ghazal", "جفنه علم الغزل", "5:48"], ["El Nil Nagashi", "النيل نجاشي", "6:06"]]), owners: SHARED, documents: ["contract_warda.pdf", "words_ar.pdf", "words_en.pdf", "shares_warda.pdf"], notes: [{ text: "Approved for the Middle East. Waiting for the new code before it goes back to Apple Music.", who: "Omar K.", when: "10 Jun, 09:20" }], custom: {} },
  { id: "gharam", title: "Layali El Ons Fi Vienna", titleAr: "ليالي الأنس في فيينا", artist: "Asmahan", kind: "Single", genre: "Film songs", rights: FULL_RIGHTS, upc: toUpc(12), date: "2026-06-26", cover: { src: "/work/runout/cover-gharam.webp", width: 900, height: 706, alt: "Poster of the film Gharam Wa Entiqam, 1944" }, tracks: toTracks("gharam", 14, "Stereo", [["Layali El Ons Fi Vienna", "ليالي الأنس في فيينا", "8:31"]]), owners: OWNED, documents: ["contract_vienna.pdf", "words_ar.pdf"], notes: [], custom: {} },
  { id: "mamnou", title: "Mamnoua El Hob", titleAr: "ممنوع الحب", artist: "Mohammed Abdel Wahab", kind: "Album", genre: "Film songs", rights: FULL_RIGHTS, upc: toUpc(13), date: "2026-07-03", cover: { src: "/work/runout/cover-mamnou.webp", width: 900, height: 660, alt: "Poster of the film Mamnoua El Hob, 1942" }, tracks: toTracks("mamnou", 15, "Stereo", [["Ya Mesafer Wahdak", "يا مسافر وحدك", "5:20"], ["Balash Tebosni", "بلاش تبوسني", "5:47"], ["Roddi Alayya", "ردي عليا", "5:19"]]), owners: SHARED, documents: ["contract_mamnoua.pdf", "words_ar.pdf", "shares_mamnoua.pdf"], notes: [], custom: {} },
  { id: "asmar", title: "Asmar Malak Rouhi", titleAr: "أسمر ملك روحي", artist: "Mounira El Mahdeya", kind: "Single", genre: "Tarab", rights: "Distribute only", upc: toUpc(14), date: "2026-07-10", cover: toPortrait("mounira", "Mounira El Mahdeya"), tracks: toTracks("asmar", 18, "Stereo", [["Asmar Malak Rouhi", "أسمر ملك روحي", "6:12"]]), owners: OWNED, documents: ["contract_asmar.pdf"], notes: [], custom: {} },
  { id: "dalili", title: "Ana Alby Dalili", titleAr: "أنا قلبي دليلي", artist: "Laila Mourad", kind: "Single", genre: "Film songs", rights: FULL_RIGHTS, upc: toUpc(15), date: "2026-07-17", cover: toPortrait("laila", "Laila Mourad"), tracks: toTracks("dalili", 19, "Stereo", [["Ana Alby Dalili", "أنا قلبي دليلي", "4:09"]]), owners: OWNED, documents: ["contract_dalili.pdf", "words_ar.pdf"], notes: [], custom: {} },
];

/** The two releases of the sample package that are not in the catalog yet. */
export const PACKAGE_RELEASES: Release[] = [
  { id: "halawa", title: "Ya Halawet El Donia", titleAr: "يا حلاوة الدنيا", artist: "Fathiyya Ahmed", kind: "Single", genre: "Tarab", rights: "Distribute only", upc: "", date: "2026-08-07", cover: toPortrait("fathiyya", "Fathiyya Ahmed"), tracks: toTracks("halawa", 20, "Stereo", [["Ya Halawet El Donia", "يا حلاوة الدنيا", "5:02"]]), owners: OWNED, documents: ["contract_halawa.pdf"], notes: [], custom: {} },
  { id: "samahto", title: "Samahto Be Ersal El Domou", titleAr: "سمحت بإرسال الدموع", artist: "Salama Hegazi", kind: "Single", genre: "Tarab", rights: "Distribute only", upc: toUpc(49), date: "", cover: toPortrait("salama", "Salama Hegazi"), tracks: toTracks("samahto", 21, "Stereo", [["Samahto Be Ersal El Domou", "سمحت بإرسال الدموع", "4:44"]]), owners: OWNED, documents: ["contract_samahto.pdf"], notes: [], custom: {} },
];

export function findRelease(releases: Release[], id: string) {
  const release = releases.find((item) => item.id === id);
  if (!release) throw new Error(`Unknown release: ${id}`);
  return release;
}

export function getRelease(id: string) {
  return findRelease(RELEASES, id);
}

export function formatDate(date: string) {
  return date ? dates.format(new Date(date)) : "No date";
}

export function getTotalLength(tracks: Track[]) {
  const seconds = tracks.reduce((total, { length }) => {
    const [minutes, rest] = length.split(":").map(Number);
    return total + minutes * SECONDS_IN_MINUTE + rest;
  }, 0);
  return `${Math.floor(seconds / SECONDS_IN_MINUTE)}:${String(seconds % SECONDS_IN_MINUTE).padStart(2, "0")}`;
}

/** What a release still needs before any store can take it. */
export function getMissing({ cover, tracks }: Release) {
  return [!cover && "a cover", !tracks.length && "a song"].filter(Boolean).join(" and ");
}
