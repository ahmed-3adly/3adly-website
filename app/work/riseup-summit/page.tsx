import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { EventPhone } from "@/components/riseup/EventPhone";
import { CIRCLE_ID } from "@/components/riseup/sessions";
import { Chapter } from "@/components/riseup/story/Chapter";
import { COLORS, FACTS, FEATURES, LESSONS } from "@/components/riseup/story/content";
import { EventStory } from "@/components/riseup/story/EventStory";
import { PlatformCompare } from "@/components/riseup/story/PlatformCompare";
import { Sources } from "@/components/riseup/story/Sources";
import { StageTries } from "@/components/riseup/story/StageTries";
import { StoreShelf } from "@/components/riseup/story/StoreShelf";
import { TwoIntros } from "@/components/riseup/story/TwoIntros";
import { FloatingNav } from "@/components/ui/FloatingNav";
import projects from "@/data/projects.json";
import "@/components/riseup/riseup.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins", display: "swap" });

const SLUG = "riseup-summit";
const LINKEDIN_URL = "https://www.linkedin.com/in/3adly/";
const NEXT_PROJECT = projects[(projects.findIndex(({ slug }) => slug === SLUG) + 1) % projects.length];

export const metadata: Metadata = {
  title: "RiseUp Summit, event app case study — Ahmed Adly",
  description: "How I designed the RiseUp Summit app for iPhone and Android, for two summits: clear stages, a smarter filter, limited seats and a working version with the real 2023 program.",
};

export default function RiseupCaseStudyPage() {
  return (
    <main className={`ru ${poppins.variable} min-h-screen bg-bg-canvas`}>
      <FloatingNav />
      <header className="ru-hero">
        <Image src="/work/riseup/venue-hall.webp" alt="" width={960} height={1280} priority className="ru-hero-photo" />
        <svg className="ru-chevrons" viewBox="0 0 400 620" aria-hidden="true"><path d="M390 20 120 310l270 290M480 20 210 310l270 290" /></svg>
        <div className="ru-hero-grid">
          <div className="ru-hero-text">
            <Image src="/work/riseup/logo-white.webp" alt="RiseUp Summit" width={720} height={327} priority className="w-[230px] h-auto" />
            <h1>A three-day summit in your pocket</h1>
            <p>RiseUp Summit runs three stages at the same time. I designed the app that helps people choose a session, find the stage and book a seat. The phone works, with the real 2023 program.</p>
            <p className="ru-note">This is the 2022 app, rebuilt in code. The filter, the timeline, the overlap warnings and the museum photo are new: I added them for this page.</p>
          </div>
          <EventPhone label="RiseUp app, working" />
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-3 md:px-6 pt-16 pb-32 space-y-6 md:space-y-10">
        <dl className="px-3 pb-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FACTS.map(({ term, detail }) => <div key={term}><dt className="text-fg-secondary text-sm">{term}</dt><dd className="mt-2 text-fg-primary text-copy leading-relaxed text-pretty">{detail}</dd></div>)}
        </dl>

        <EventStory />

        <Chapter stage="creative" name="Easy to use" kind="The hardest part" title="Which stage, what time, is it on my list?" intro="Making the app easy was the hardest problem. People use it while they walk, so each card answers three questions in the same order. The stage name took three tries. Tap each one and watch it move.">
          <StageTries />
        </Chapter>

        <Chapter stage="tech" name="Filter" kind="New for this page" title="What can I still catch?" intro="The first filter was a form with type, stage and topic. It did not answer the real question: what can I join, when I am free? The new one shows each session as a small bar, so you see the day change while you choose. Turn on “Fits my agenda” and overlaps disappear. Then try the timeline button next to the filter." aside={<EventPhone label="New filter, working" start={{ screen: "sessions", day: "17", sheet: "shown" }} />} />

        <Chapter stage="capital" name="iPhone and Android" kind="Platform limits" title="One design, two systems" intro="In 2022, the native parts of iOS and Android limited what we could draw. The card, the colors and the order stayed the same, but smaller parts followed each system. These three come from the two builds, redrawn with a real session.">
          <PlatformCompare />
        </Chapter>

        <Chapter stage="circle" name="Limited seats" kind="New feature" title="A seat, not only a time" intro="We wanted features that other event apps did not have. A talk can take a crowd, but a small session has a few chairs. So the button shows how many seats are left, and each booking gets its own code. This one is a real speakers’ circle from 2023: eight people, one hour. Book it, then open your pass." aside={<EventPhone label="Seat booking, working" start={{ screen: "details", sessionId: CIRCLE_ID }} />} />

        <Chapter stage="tech" name="Two summits" kind="2021 and 2022" title="Same app, a new intro each time" intro="Both summits used the same design. Only the intro changed, so the app opened with the story of that year. Switch between the two." aside={<TwoIntros />}>
          <div className="ru-features">
            {FEATURES.map(({ name, items }) => <div key={name}><h3>{name}</h3><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}
          </div>
        </Chapter>

        <Chapter stage="creative" name="Brand and stores" kind="Launch" title="The store page is a screen too" intro="Early drafts were purple. RiseUp’s brand book gives the Summit its own blue, and the final app uses it. I also designed the icon and the pictures for the App Store and Google Play. These are the originals from 2022, with the test sessions we had then.">
          <ul className="ru-colors">{COLORS.map(({ name, value, isLight }) => <li key={name} style={{ background: value, color: isLight ? "#14142b" : "#ffffff" }}>{name}<span>{value}</span></li>)}</ul>
          <StoreShelf />
        </Chapter>

        <Chapter stage="capital" name="Looking back" kind="Lessons" title="What I would change today" intro="This is an older project. These are three things I would do differently now.">
          <ol className="ru-lessons">{LESSONS.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </Chapter>

        <section className="rounded-[20px] bg-[#fce100] text-[#14142b] p-8 md:p-14">
          <h2 className="font-(family-name:--ru-face) font-semibold text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.1] tracking-[-0.03em] text-balance max-w-[18ch]">Planning an event or a mobile app?</h2>
          <p className="mt-5 text-copy font-medium leading-[1.6] max-w-[46ch] text-pretty">I can take it from the first screens to the store page.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#contact" className="inline-flex items-center gap-2 min-h-12 px-6 rounded-[10px] text-copy font-semibold bg-[#14142b] text-white">Contact me<ArrowRight size={18} aria-hidden="true" /></Link>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-12 px-6 rounded-[10px] text-copy font-semibold ring-1 ring-inset ring-[#14142b]">LinkedIn</a>
          </div>
        </section>

        <Sources />

        <Link href={`/work/${NEXT_PROJECT.slug}`} className="group flex items-center justify-between gap-6 px-8 py-7 md:px-14 rounded-[20px] bg-bg-surface text-fg-primary">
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
