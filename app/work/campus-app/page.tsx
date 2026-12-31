import type { Metadata } from "next";
import { Onest } from "next/font/google";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CampusMark } from "@/components/campus/CampusMark";
import { CampusPhone } from "@/components/campus/CampusPhone";
import { DECISIONS, FACTS, KEPT, RATIOS, SOURCES } from "@/components/campus/story/content";
import { PHOTO_CREDITS } from "@/components/campus/story/photoCredits";
import { DayPhone } from "@/components/campus/story/DayPhone";
import { EyeTest } from "@/components/campus/story/EyeTest";
import { FirstMinute } from "@/components/campus/story/FirstMinute";
import { HomeCompare } from "@/components/campus/story/HomeCompare";
import { HouseRules } from "@/components/campus/story/HouseRules";
import { OneSeat } from "@/components/campus/story/OneSeat";
import { AllScreens } from "@/components/campus/story/AllScreens";
import { SameParts } from "@/components/campus/story/SameParts";
import { Section } from "@/components/campus/story/Section";
import { SharedParts } from "@/components/campus/story/SharedParts";
import { Wireframes } from "@/components/campus/story/Wireframes";
import { FloatingNav } from "@/components/ui/FloatingNav";
import projects from "@/data/projects.json";
import "@/components/campus/campus.css";

const onest = Onest({ subsets: ["latin"], variable: "--font-onest", display: "swap" });

const SLUG = "campus-app";
const LINKEDIN_URL = "https://www.linkedin.com/in/3adly/";
const NEXT_PROJECT = projects[(projects.findIndex(({ slug }) => slug === SLUG) + 1) % projects.length];

export const metadata: Metadata = {
  title: "Campus, a university app case study — Ahmed Adly",
  description: "How twelve campus services became one app: buses, bikes, food, events, a map and a wallet that work together. With a working phone to try.",
};

export default function CampusCaseStudyPage() {
  return (
    <main className={`cp ${onest.variable} min-h-screen bg-bg-canvas`}>
      <FloatingNav />
      <header className="cp-hero" id="product">
        <div className="cp-hero-in">
          <div className="cp-hero-text">
            <p className="cp-name"><CampusMark size={30} />Campus</p>
            <h1>One app for the whole campus day</h1>
            <p>A student needs a bus, a bike, lunch, a room number and money, all before 13:00. I designed the university app that holds twelve services. Pick an hour and try it.</p>
            <p className="cp-hero-note">The app is real and released. The name is changed, and the design is rebuilt in code for this page.</p>
          </div>
          <DayPhone />
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-3 md:px-6 pt-16 pb-32 space-y-6 md:space-y-8">
        <dl className="px-3 pb-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACTS.map(({ term, detail }) => <div key={term}><dt className="text-fg-secondary text-sm">{term}</dt><dd className="mt-2 text-fg-primary text-copy leading-relaxed text-pretty">{detail}</dd></div>)}
        </dl>

        <Section title="The hard part: all of this in one app, and still easy" intro="Buses, food, bikes, a wallet and eight more. Each one could be an app of its own, with its own lists, rules and payments. Side by side, they give the student twelve things to learn. And every phase added one more. Four decisions keep it simple." aside={<SharedParts />}>
          <ol className="cp-decisions">{DECISIONS.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </Section>

        <Section title="Wireframes: boxes first, colors last" intro="Wireframes were a step in the original project too. The ones below are redrawn for this page. In grey boxes there is no color or photo to hide a weak idea, so you only judge the order of things. Pick a flow, then switch to the final screens.">
          <Wireframes />
        </Section>

        <Section title="Twelve icons do not know what time it is" intro="The first version opened on a grid of twelve equal services, and the student had to know which one to open. The new first page reads the day and shows the next step, with the whole action inside it. The twelve services are still one tap away. Switch between the two." aside={<HomeCompare />} />

        <Section title="The first minute: four questions, and you see why" intro="An app this big needs to know you a little. Each question shows at once what your answer changes. You can skip any time, and the app still works. The sample day stays the same: Laila, a second year student." aside={<FirstMinute />}>
          <ol className="cp-try"><li>Choose New student. The first page changes under your finger.</li><li>Choose Dokki. You see the first bus, and the class you will be in time for.</li><li>Turn off the messages you do not want, before the phone asks.</li><li>Open your day. Your stop and your shortcuts are already there.</li></ol>
        </Section>

        <Section tone="ink" title="Book one seat, and five services change" intro="Twelve services in one app are only useful when they talk to each other. This runs on the same data as the phone. Save the seat and watch.">
          <OneSeat />
        </Section>

        <Section title="Every service needs rules before it needs screens" intro="What happens when the bus is full, the kitchen is already cooking or the lift is broken? Each answer is a rule, and each rule is in the working app. Try to break them.">
          <HouseRules />
        </Section>

        <Section title="All twelve services, and every screen" intro="Pick a service to open it in the phone, or choose any screen below. Everything is live, so you can keep going from there.">
          <AllScreens />
        </Section>

        <Section title="The map does not stop at the door" intro="A dot means you have something in that building today. Tap a building to see who works there, then go inside: every floor, its rooms, toilets, stairs and lift." aside={<CampusPhone moment="lunch" place={{ view: "map", id: "food" }} label="Campus map, working" />}>
          <ol className="cp-try"><li>Search for D214, then open the way from the door. It is on floor 2.</li><li>Go from floor to floor: set where you are, then tap a room on another floor.</li><li>Ask for a way without stairs, or for the nearest toilet.</li><li>Take a bike to the food court. The amber dot moves on the path.</li><li>Park. The fare, the receipt and your next stop come together.</li></ol>
        </Section>

        <Section tone="now" title="One wallet pays, and one place answers" intro="In the original, the wallet and the bikes each had their own history. Here every payment is one line in one list, and it looks the same everywhere. If something is wrong, open the payment and say so. You can see where your complaint is. No card? Get a code and pay with cash, or send a link to your family." aside={<CampusPhone moment="event" place={{ view: "wallet" }} label="Campus wallet, working" />} />

        <Section title="One look, and amber means now" intro="The app grew for three years, one service at a time. Each service used to have its own color, and some had their own logo. That made one app feel like many. Now they share the same parts and plain names, and one color has one job.">
          <SameParts />
        </Section>

        <Section title="Colors that work for every eye" intro="A campus app is often read outside, in the sun, while walking. So all text in the app reaches a contrast of 7:1, the strictest level of the web standard. About 1 in 12 men sees some colors differently, so no message depends on color alone. Change the eyes and use the app." aside={<EyeTest />}>
          <ul className="cp-ratios">{RATIOS.map(({ name, back, text, ratio }) => <li key={name} style={{ background: back, color: text }}>{name}<b>{ratio}:1</b></li>)}</ul>
          <p className="cp-sources">The other eyes are simulated with the model by Machado and others, 2009. Sources:{SOURCES.map(({ name, href }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}</p>
        </Section>

        <Section title="What is old, new and sample" intro="So you can judge the right things.">
          <div className="cp-kept">{KEPT.map(({ title, text }) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
          <p className="cp-credits">Food and event photos from Unsplash, by{PHOTO_CREDITS.map(({ by, href }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer">{by}</a>)}</p>
        </Section>

        <section className="cp-section" data-tone="ink">
          <div className="cp-section-text"><h2>Have many services and one app to put them in?</h2><p>I can map the journeys, connect the services and design one system for all of them.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full text-copy font-semibold bg-[#f9a113] text-[#081b31]">Contact me<ArrowRight size={18} aria-hidden="true" /></Link>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-12 px-6 rounded-full text-copy font-semibold bg-[#275591] text-white">LinkedIn</a>
            </div>
          </div>
        </section>

        <Link href={`/work/${NEXT_PROJECT.slug}`} className="group flex items-center justify-between gap-6 px-8 py-7 md:px-14 rounded-[32px] bg-bg-surface text-fg-primary">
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
