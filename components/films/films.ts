export const KINDS = ["Creators", "Skits", "Stories", "Motion"] as const;
export type Kind = (typeof KINDS)[number];

export interface Film {
  id: string;
  title: string;
  kind: Kind;
  language: "Arabic" | "English";
  seconds: number;
  /** What happens, in English, because most of the films speak Arabic. */
  story: string;
  /** What I chose or learned. */
  note: string;
  hasRaw?: boolean;
}

const MEDIA = "/work/short-video";

export const FILMS: Film[] = [
  { id: "reebok-zoom", title: "Reebok, endless zoom", kind: "Motion", language: "English", seconds: 30, story: "Four old Reebok shoes, and a true story about each one. The camera never cuts. It dives into a shoe and comes out in the next story.", note: "The code sits on a sticker from the first second to the last." },
  { id: "bank-code", title: "Noon, the stolen code", kind: "Stories", language: "Arabic", seconds: 80, story: "Reem tells Dana how one bank code put her sister’s card on a thief’s phone. Dana’s own phone keeps buzzing.", note: "A useful warning first. The offer comes only when the story needs it." },
  { id: "dkny-connie", title: "DKNY, the black bag", kind: "Creators", language: "Arabic", seconds: 15, story: "A creator opens the box, turns the bag, and shows the inside and the strap.", note: "One clip, no cuts to hide behind. The voice, the price and the code came later.", hasRaw: true },
  { id: "kashta", title: "Noon, the broken tent", kind: "Skits", language: "Arabic", seconds: 21, story: "The camping trip is tomorrow and the tent is broken. The son says: do not order without the code.", note: "People watched 63% of it on average, the most of any short on the channel by mid December." },
  { id: "before-you-pay", title: "Before you pay", kind: "Stories", language: "Arabic", seconds: 29, story: "We try one 10% cashback code on real products. On a big basket it stops at 75 riyals.", note: "Real products and a real basket. It kept the most viewers of all." },
  { id: "extreme-solution", title: "Extreme Solution, company film", kind: "Stories", language: "English", seconds: 43, story: "A software company from its first projects to AI agents, in one line that keeps moving.", note: "AI clips and motion in one film, in a tall and a wide size." },
  { id: "reebok-cinematic", title: "Reebok, shoe ad", kind: "Motion", language: "English", seconds: 30, story: "The same four shoes as a fast shoe ad with big type.", note: "The picture moves the words. The ball hits the letters, and the thumb blows up the word PUMP." },
  { id: "dkny-alya", title: "DKNY, the beige bag", kind: "Creators", language: "Arabic", seconds: 30, story: "A creator cuts the tape, sees the bag and talks about the stitching and the gold logo.", note: "37.4% of viewers stayed. The best result with a creator.", hasRaw: true },
  { id: "virgin", title: "Virgin Mobile, lost in Dubai", kind: "Skits", language: "Arabic", seconds: 30, story: "A father lands in Dubai with no internet. His daughter got a visitor SIM before they left the airport.", note: "The problem is on screen before anyone says a word about the offer." },
  { id: "novakid", title: "Novakid, the translator", kind: "Skits", language: "Arabic", seconds: 30, story: "The teacher complains in English. The boy translates every complaint into praise, and his father buys him presents.", note: "The joke is the product: the father needs the English lessons too." },
  { id: "price-watch", title: "Price watch", kind: "Stories", language: "Arabic", seconds: 30, story: "Ten sale prices, treated like evidence in a police case. Which discounts are real?", note: "The film asks people to guess, and the answer comes in the next one." },
  { id: "eyewa", title: "Eyewa, bronze frames", kind: "Creators", language: "English", seconds: 15, story: "A creator tries on sunglasses and moves closer to the camera.", note: "The face comes to the glasses, so the product fills the screen without a cut.", hasRaw: true },
  { id: "discount-doors", title: "Four doors", kind: "Stories", language: "Arabic", seconds: 30, story: "Four doors, four discounts. Each door opens on a bigger one.", note: "Every door is a reason to wait for the next one." },
  { id: "mall-story", title: "A normal day at the mall", kind: "Stories", language: "Arabic", seconds: 30, story: "Dana runs from shop to shop and arrives when everything is sold out.", note: "Drawn and moved in code. An early film, before the painted characters." },
  { id: "noon-dot", title: "Noon, move the dot", kind: "Motion", language: "Arabic", seconds: 15, story: "439.00 becomes 43.90 when the dot moves. That is what came back on a 10% code.", note: "One dot tells the whole offer, and then the real basket proves it." },
  { id: "namshi", title: "Namshi, big type", kind: "Motion", language: "Arabic", seconds: 15, story: "The offer in huge Arabic letters, on the beat.", note: "Quick to make, and it looks good. Very few people stayed." },
];

export const getFilm = (id: string): Film => {
  const film = FILMS.find((item) => item.id === id);
  if (!film) throw new Error(`No film with the id "${id}"`);
  return film;
};

export const getMedia = (id: string, folder: "films" | "raw" | "tries" = "films") => ({
  src: `${MEDIA}/${folder}/${id}.mp4`,
  poster: `${MEDIA}/posters/${folder}-${id}.webp`,
});

export const toClock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
