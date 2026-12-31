import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CharacterKit } from "@/components/films/CharacterKit";
import { CodeTimes } from "@/components/films/CodeTimes";
import { BUZZ_ANSWER_AT, BUZZES, COMPANY_NOTES, FACTS, MISTAKES, REEBOK_RAW, REEBOK_TRIES, SINK_TAKES, UGC_RULES } from "@/components/films/content";
import { FilmRoom } from "@/components/films/FilmRoom";
import { getFilm, getMedia, toClock } from "@/components/films/films";
import { Loop } from "@/components/films/Loop";
import { Player } from "@/components/films/Player";
import { RawWall } from "@/components/films/RawWall";
import { Reel } from "@/components/films/Reel";
import { StayedChart } from "@/components/films/StayedChart";
import { FloatingNav } from "@/components/ui/FloatingNav";
import projects from "@/data/projects.json";
import "@/components/films/films.css";

const SLUG = "short-video";
const LINKEDIN_URL = "https://www.linkedin.com/in/3adly/";
const NEXT_PROJECT = projects[(projects.findIndex(({ slug }) => slug === SLUG) + 1) % projects.length];
const CONNIE = getFilm("dkny-connie");
const BANK = getFilm("bank-code");
const COMPANY = getFilm("extreme-solution");

export const metadata: Metadata = {
  title: "Short films with AI, UGC and motion case study | Ahmed Adly",
  description: "16 short films in Arabic and English, the raw AI clips behind them, the versions I dropped, and what I changed when people stopped watching after two seconds.",
};

export default function ShortVideoCaseStudyPage() {
  return (
    <main className="vf-story min-h-screen bg-bg-canvas">
      <FloatingNav />
      <div className="mx-auto max-w-[1280px] px-6 pt-32 pb-32">
        <header className="vf-hero">
          <div>
            <h1 className="font-syne">You have about two seconds</h1>
            <p>That is how long people gave my first films. This page has 16 short films, the raw AI clips behind them, the versions I dropped, and what I changed when people left.</p>
            <p className="vf-honest">The people in these films are made with AI. I wrote what they say, and I chose which take you see.</p>
            <a href="#films">Watch the films</a>
          </div>
          <div className="vf-openings">
            <Loop {...getMedia("openings")} label="The first two seconds of ten films" />
            <p>Ten films, two seconds each. Would you stay?</p>
          </div>
        </header>

        <FilmRoom />
        <p className="vf-hint">Three films have a second button that shows the raw clip at the same moment, without sound. The room is a plain gray on purpose. A colored background changes how you see the colors in a film.</p>

        <dl className="vf-facts">
          {FACTS.map(({ term, detail }) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
        </dl>

        <Reel title="People stay for things. Letters lose them." intro="I made the same kind of offer in four ways: a real basket, a creator, a cartoon, and big type. Then I looked at how many people stayed.">
          <StayedChart />
        </Reel>

        <Reel title="From a raw clip to a film" intro="The clip on the left is what the AI gave me. Everything a buyer needs comes after it: a new voice, the country, the price and the code. Press play and watch both.">
          <Player title={CONNIE.title} seconds={CONNIE.seconds} final={getMedia(CONNIE.id)} raw={getMedia(CONNIE.id, "raw")} isSideBySide>
            <h3 className="font-syne">What I asked for</h3>
            <blockquote>
              <p>Static camera on a tripod at chest height, framed waist-up. Both of her hands are visible and handle the bag the whole time; she holds no phone.</p>
              <p>7 to 11 seconds: close-up of her fingers running over the gold hardware and opening the top flap to show the inside.</p>
            </blockquote>
            <p>Two parts of the real prompt. I write it like a note to a camera crew: where the camera stands, what the hands do, and what happens in each second.</p>
          </Player>
          <ul className="vf-rules">
            {UGC_RULES.map(({ title, text }) => <li key={title}><h3 className="font-syne">{title}</h3><p>{text}</p></li>)}
          </ul>
        </Reel>

        <Reel title="Six more raw clips" intro="No cards, no words and no sound. This is only the picture that the AI gave me.">
          <RawWall />
        </Reel>

        <Reel title="One film, five tries" intro="Four old Reebok shoes, and each one has a true story. It took five versions to find the film. It began with these clips of the shoes.">
          <ul className="vf-loops">
            {REEBOK_RAW.map(({ id, label }) => <li key={id}><Loop {...getMedia(id, "raw")} label={label} /><p>{label}</p></li>)}
          </ul>
          <ol className="vf-tries">
            {REEBOK_TRIES.map(({ id, folder, title, text, result }) => (
              <li key={id} data-result={result}>
                <Loop {...getMedia(id, folder)} label={title} />
                <div><p className="vf-result">{result}</p><h3 className="font-syne">{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
          <h3 className="vf-subtitle font-syne">Then I saw when people left</h3>
          <CodeTimes />
        </Reel>

        <Reel title="Watch her phone" intro="Reem tells Dana how one bank code emptied her sister’s card. Dana’s own phone buzzes five times, and she does not look. The film never explains it until the end.">
          <Player title={BANK.title} seconds={BANK.seconds} final={getMedia(BANK.id)} marks={BUZZES}>
            <details>
              <summary>Who is buying with Dana’s card?</summary>
              <p>Nobody. At {toClock(BUZZ_ANSWER_AT)} she turns the phone over. It was Noon, with news about her order. She typed a code too, and hers gives money back.</p>
            </details>
            <p>I wanted the offer to answer a question that people already have. So the fear comes first, and the code arrives as the relief.</p>
            <p>The numbers in the film are real, and their sources are on screen: the Singapore police, a survey in the UAE, and the newspaper Emarat Al Youm. The sister is invented.</p>
          </Player>
        </Reel>

        <Reel title="Hands are the hard part" intro="I tried to draw arms in code, and they looked wrong three times. So each character was painted once as a full set. A new scene now starts from the set, not from a new drawing.">
          <CharacterKit />
        </Reel>

        <Reel title="A film for a company" intro="Extreme Solution needed one film that says who they are, from the first projects to AI agents. It mixes AI clips with motion, in 43 seconds.">
          <Player title={COMPANY.title} seconds={COMPANY.seconds} final={getMedia(COMPANY.id)}>
            <ul className="vf-notes">{COMPANY_NOTES.map(({ title, text }) => <li key={title}><h3 className="font-syne">{title}</h3><p>{text}</p></li>)}</ul>
            <div>
              <h3 className="font-syne">Four takes for one leaking sink</h3>
              <p>Six AI clips took eleven takes. This one needed four.</p>
              <ul className="vf-loops">
                {SINK_TAKES.map(({ id, text }) => <li key={id}><Loop {...getMedia(id, "raw")} label={text} /><p>{text}</p></li>)}
              </ul>
            </div>
          </Player>
        </Reel>

        <Reel title="What went wrong" intro="Making a film is quick now. Making one that people finish is not.">
          <div className="vf-mistakes">
            {MISTAKES.map(({ title, text }) => <article key={title}><h3 className="font-syne">{title}</h3><p>{text}</p></article>)}
          </div>
        </Reel>

        <section className="vf-end">
          <h2 className="font-syne">Need films people do not skip?</h2>
          <p>Send me the product. I will tell you which kind of film I would try first, and why.</p>
          <div>
            <Link href="/#contact">Contact me<ArrowRight size={18} aria-hidden="true" /></Link>
            <Link href="/work/alkoupon">See the AlKoupon website</Link>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </section>

        <Link href={`/work/${NEXT_PROJECT.slug}`} className="group mt-4 flex items-center justify-between gap-6 px-8 py-7 md:px-14 rounded-[20px] bg-bg-surface text-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <span>
            <span className="block text-sm text-fg-secondary">Next project</span>
            <span className="mt-1 block font-syne font-bold text-2xl group-hover:underline underline-offset-4">{NEXT_PROJECT.title}</span>
            <span className="block mt-1 text-sm text-fg-secondary">{NEXT_PROJECT.type}</span>
          </span>
          <ArrowRight size={24} aria-hidden="true" className="shrink-0" />
        </Link>
      </div>
    </main>
  );
}
