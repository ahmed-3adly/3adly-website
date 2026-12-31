export const FACTS = [
  { term: "What", detail: "15 short films for AlKoupon, my coupon website for the Gulf, and one film for Extreme Solution, a software company." },
  { term: "When", detail: "October to December 2026." },
  { term: "What I did", detail: "Ideas, scripts, direction, choosing the takes, edit and motion." },
  { term: "Tools", detail: "Seedance and Veo for the clips with people, Nano Banana for the drawings, ElevenLabs for voices, music and lip sync. The motion is code, written with Claude in Remotion." },
  { term: "The people", detail: "Made with AI. No real person appears in the films for AlKoupon, and no one here is a real customer." },
  { term: "The brands", detail: "They are offers on AlKoupon. They are not my clients." },
];

export interface RawClip { id: string; title: string; note: string }

export const RAW_CLIPS: RawClip[] = [
  { id: "dkny-alya", title: "DKNY, the beige bag", note: "Count the hands after second 12. I covered this part in the film." },
  { id: "honor", title: "HONOR 600", note: "The orange phone is the real color of the product." },
  { id: "eyewa", title: "Eyewa", note: "She moves closer three times. That was in the plan." },
  { id: "kashta", title: "Noon, the broken tent", note: "The phone screen is empty here. The real one goes in later." },
  { id: "virgin", title: "Virgin Mobile", note: "The first five seconds, with no words on them." },
  { id: "novakid", title: "Novakid", note: "The bubbles with the wrong translation came later." },
];

export const UGC_RULES = [
  { title: "Both hands on the bag", text: "An earlier film had a selfie shot, and it gave the creator three hands. Since then the phone stands on a tripod and both hands hold the product." },
  { title: "A new voice", text: "The picture was good, but the voice in the clip said simple Arabic words wrong. I made every line again with a Saudi AI voice, then a lip sync tool moved her mouth to match." },
  { title: "Only what you can see", text: "She can say the gold looks good on black. She can never say she used it for a week, or that she saved money." },
  { title: "Check the small letters", text: "The DKNY logo came out mirrored, twice. I flipped the whole clip, and it reads right. That cost nothing. A new clip would have." },
];

export interface Try { id: string; folder: "films" | "tries"; title: string; text: string; result: "Dropped" | "Kept" | "Posted" | "Final" }

export const REEBOK_RAW = [
  { id: "reebok-fury", label: "Instapump Fury" },
  { id: "reebok-pump", label: "The thumb on the pump" },
  { id: "reebok-ball", label: "Club C and a tennis ball" },
  { id: "reebok-freestyle", label: "Freestyle Hi" },
];

export const REEBOK_TRIES: Try[] = [
  { id: "shopping", folder: "tries", title: "A shopping trip", text: "Price tags, hearts and a shopping bag around the shoes. It looked like an app. I wanted a shoe ad.", result: "Dropped" },
  { id: "plain-cuts", folder: "tries", title: "Plain cuts", text: "Full screen shoes, hard cuts on the beat, two lines of type at most. The right feeling, but the words only sat there.", result: "Kept" },
  { id: "late-code", folder: "tries", title: "The picture moves the words", text: "The ball hits the letters of REVENGE. The thumb blows up PUMP. This one went out on TikTok, with the code at the end.", result: "Posted" },
  { id: "drawn", folder: "tries", title: "The drawing takes over", text: "An eight second test. The shoe stays real and the world around it becomes ink. The look was strong. The words did not tell a story yet.", result: "Dropped" },
  { id: "reebok-zoom", folder: "films", title: "Endless zoom", text: "The drawings stayed and the cuts went away. Every shoe hides the next story, and the last picture falls back into the first.", result: "Final" },
];

export const CODE_TIMES = { film: 30, watched: 2.1, before: 25.8, after: 0.3 };

export interface StayedRow { label: string; detail: string; percent: number }

export const STAYED: StayedRow[] = [
  { label: "Real products in a basket", detail: "Before you pay, 1,089 views", percent: 41.3 },
  { label: "A creator opens a bag", detail: "DKNY, 1,227 views", percent: 37.4 },
  { label: "A code card in English", detail: "A shoe store, 1,449 views", percent: 32 },
  { label: "Cartoon", detail: "Noon, 464 views", percent: 17.4 },
  { label: "Cartoon", detail: "Huawei, 236 views", percent: 11 },
  { label: "Big Arabic type", detail: "Namshi, under 260 views", percent: 5.8 },
  { label: "Big Arabic type", detail: "Noon, under 260 views", percent: 4.7 },
];

export const BUZZES = [
  { at: 8.6, text: "One. Dana turns the phone face down." },
  { at: 9.6, text: "Two. She is still listening to Reem." },
  { at: 31.1, text: "Three. Reem has just said that the thief keeps buying." },
  { at: 56.1, text: "Four. Dana remembers that she typed a code too." },
  { at: 62.7, text: "Five. She has to look." },
];
export const BUZZ_ANSWER_AT = 64.2;

export const CHARACTERS = ["Dana", "Reem", "Hessa"] as const;
export type Character = (typeof CHARACTERS)[number];
export const SHEETS = [
  { id: "poses", label: "Whole body" },
  { id: "faces", label: "Faces" },
  { id: "arms", label: "Arms" },
  { id: "hands", label: "Hands" },
] as const;

export const SINK_TAKES = [
  { id: "es-sink-1", text: "Take 1. The phone is missing." },
  { id: "es-sink-2", text: "Take 2. He talks to the camera." },
  { id: "es-sink-3", text: "Take 3. He smiles at a leak." },
  { id: "es-sink-4", text: "Take 4. A real problem. This one is in the film." },
];

export const COMPANY_NOTES = [
  { title: "Too many words", text: "The first cut had about four words a second. I took out whole shots and second lines, and it went down to about three." },
  { title: "Too much red", text: "Red is the company color, and it filled 91% of the color on screen. Then I kept it for the company only, and it went down to about 20%." },
  { title: "The AI did not show", text: "The first cut said that an AI does the work, and nobody could see it. Now its card opens in the middle and does the job in front of you." },
];

export const MISTAKES = [
  { title: "The wrong country", text: "The codes work in the Gulf, and most of the early views came from Egypt. Now the country is on screen in the first second." },
  { title: "Buttons over the price", text: "TikTok puts its buttons on top of the film, and they covered some of my prices. Now a script checks that every word stays in the free area. You can switch that area on in the player above." },
  { title: "Too many quick films", text: "I made many films with only big type, because they are fast to make. People left. I would make fewer, with a real product in each one." },
  { title: "Small numbers", text: "Most of these films have a few hundred views. I use the numbers to choose what to try next. They do not prove anything yet." },
];
