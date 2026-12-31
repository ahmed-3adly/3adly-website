import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import { ArrowRight } from "lucide-react";

import { DeskProvider } from "@/components/runout/DeskProvider";
import { Frame } from "@/components/runout/Frame";
import { RunoutLogo } from "@/components/runout/RunoutLogo";
import { ColorQuiz } from "@/components/runout/story/ColorQuiz";
import { DECISIONS, FACTS, MISTAKES, YEARS } from "@/components/runout/story/content";
import { Groove } from "@/components/runout/story/Groove";
import { LayoutTries } from "@/components/runout/story/LayoutTries";
import { ModuleList } from "@/components/runout/story/ModuleList";
import { SongJourney } from "@/components/runout/story/SongJourney";
import { SystemBoard } from "@/components/runout/story/SystemBoard";
import { Workspace } from "@/components/runout/Workspace";
import { FloatingNav } from "@/components/ui/FloatingNav";
import projects from "@/data/projects.json";
import "@/components/runout/runout.css";

const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500"], variable: "--font-plex-arabic", display: "swap" });

const SLUG = "music-rights-platform";
const LINKEDIN_URL = "https://www.linkedin.com/in/3adly/";
const NEXT_PROJECT = projects[(projects.findIndex(({ slug }) => slug === SLUG) + 1) % projects.length];

export const metadata: Metadata = {
  title: "Runout, music rights platform case study — Ahmed Adly",
  description: "How I designed the system a music company uses to manage artists, songs and rights, send them to stores, and fix a refused release in one place. With a working product to try.",
};

export default function RunoutCaseStudyPage() {
  return (
    <DeskProvider>
      <main className={`${plex.variable} ${plexArabic.variable} ro-story min-h-screen bg-bg-canvas`}>
        <FloatingNav />
        <div className="mx-auto max-w-[1280px] px-6 pt-32 pb-32">
          <header className="ro-hero">
            <div>
              <p className="ro-brand"><RunoutLogo height={46} /></p>
              <h1 className="font-syne">Every song, all the way to the store</h1>
              <p>Runout is the system behind a music catalog. It keeps artists, songs and rights in order, sends them to the stores, and when a store says no, it tells you why and what to fix.</p>
            </div>
            <SongJourney />
          </header>

          <Workspace />
          <p className="ro-hint">Try it: fix one of the three releases on the home screen, add a song, or search for a name in Arabic. Every change you make is in the audit log. The singers and songs are real classics, with photos and film posters in the public domain, from Wikimedia Commons. They are not clients, and what happens to them here is made up.</p>

          <dl className="ro-page-facts">
            {FACTS.map(({ term, detail }) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
          </dl>

          <Groove title="26 notes, 15 modules, about 95 screens" intro="Phase three began with 26 points from one client meeting. They became 15 modules, and most of them touch each other: a new field appears in a form, a table, a filter and an export. Pick a module to see what I designed, then open it in the product.">
            <ModuleList />
          </Groove>

          <Groove title="A refused song is a sentence, not a red dot" intro="The old list showed “failed” and a percentage, and no reason. The reason, the fix and the history needed a place. I tried three.">
            <LayoutTries />
          </Groove>

          <Groove title="One bad row never stops the rest" intro="A package holds songs, covers, videos and papers for many releases. The good ones go in, and the broken ones wait with the reason and the field to fix. Start the import.">
            <Frame id="importer" label="Importer, working" />
          </Groove>

          <Groove title="New fields without a developer" intro="My first version was a wizard with three steps. The final one is a single panel that saves at once. People see the real form while they type, because a list of fields does not show the page it lands on.">
            <Frame id="fields" label="Custom fields, working" />
          </Groove>

          <Groove title="Small choices people feel all day" intro="Nobody praises a table. They only notice when it slows them down. These are five things I changed along the way.">
            <ul className="ro-decisions">
              {DECISIONS.map(({ topic, dropped, kept }) => <li key={topic}><h3 className="font-syne">{topic}</h3><p><span>What I dropped</span>{dropped}</p><p><span>What I kept</span>{kept}</p></li>)}
            </ul>
          </Groove>

          <Groove id="design-system" title="1,733 loose colors became one system" intro="The product had grown for years, and so had its colors. I cleaned the phase three screens until no color was typed by hand. For this page I rebuilt the set: every color has one job, and nothing has a double.">
            <SystemBoard />
            <ColorQuiz />
          </Groove>

          <Groove title="Five years, one product" intro="I could not start again with every phase. Each one had to fit on top of the last.">
            <ol className="ro-years">
              {YEARS.map(({ year, title, text }) => <li key={year}><strong>{year}</strong><h3 className="font-syne">{title}</h3><p>{text}</p></li>)}
            </ol>
          </Groove>

          <Groove title="What went wrong" intro="Phase three is a finished design with some open points. I do not have numbers from daily use yet, so I will not show any. I can show what I learned.">
            <div className="ro-mistakes">
              {MISTAKES.map(({ title, text }) => <article key={title}><h3 className="font-syne">{title}</h3><p>{text}</p></article>)}
            </div>
          </Groove>

          <Groove title="What is new on this page" intro="I changed the original design for this case study. These parts are mine, and no team has tested them yet.">
            <ul className="ro-new">
              <li>Home starts with what is broken. The original starts with totals.</li>
              <li>After an edit, each store shows that it still has the old version, with one button to send the new one.</li>
              <li>One search finds an artist, a release or a song, in Arabic, in English or by code.</li>
              <li>You fix the problem inside the panel. In the original, the panel explains and you fix it on another page.</li>
              <li>The code is checked before the release leaves, so the store does not find the mistake first.</li>
              <li>The form preview sits next to the field you are adding, not in a second panel.</li>
              <li>A closed ring means the store has it. An open ring means it does not.</li>
            </ul>
          </Groove>

          <section className="ro-end">
            <h2 className="font-syne">Have a system people use all day?</h2>
            <p>I can walk you through this one, including the parts that are not on the page.</p>
            <div>
              <Link href="/#contact">Contact me<ArrowRight size={18} aria-hidden="true" /></Link>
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
    </DeskProvider>
  );
}
