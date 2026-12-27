import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Baloo_Bhaijaan_2, Lalezar } from "next/font/google";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  FACTS, FIND_POINTS, FOR_YOUR_STORE, FOUND_POINTS, LIVE_URL, RETURN_POINTS, SEASONS, SHOTS, SUMMARY, TEAM_POINTS, TRUST_POINTS,
} from "@/components/alkoupon/content";
import { DesignSystem } from "@/components/alkoupon/DesignSystem";
import { PointList } from "@/components/alkoupon/PointList";
import { CloseUp, PhonePair, WideShot } from "@/components/alkoupon/Shots";
import { alkouponTheme } from "@/components/alkoupon/tokens";
import { Section } from "@/components/grosy/case-study/Section";
import { FloatingNav } from "@/components/ui/FloatingNav";
import projects from "@/data/projects.json";
import "@/components/alkoupon/alkoupon.css";

const baloo = Baloo_Bhaijaan_2({ subsets: ["arabic", "latin"], variable: "--font-baloo", display: "swap", preload: false });
const lalezar = Lalezar({ subsets: ["arabic", "latin"], weight: "400", variable: "--font-lalezar", display: "swap", preload: false });

const SLUG = "alkoupon";
const NEXT_PROJECT = projects[(projects.findIndex(({ slug }) => slug === SLUG) + 1) % projects.length];
const BUTTON = "inline-flex items-center gap-2 min-h-12 px-6 rounded-full text-copy font-semibold focus-visible:outline-2 focus-visible:outline-offset-4";

export const metadata: Metadata = {
  title: "AlKoupon, a shopping website in Arabic and English — Ahmed Adly",
  description: "How a live shopping website for six Gulf countries helps people find an offer, trust it and use it, and what the same ideas can do for an online store.",
};

export default function AlkouponCaseStudyPage() {
  return (
    <main className={`${baloo.variable} ${lalezar.variable} min-h-screen bg-bg-canvas`} style={alkouponTheme}>
      <FloatingNav />
      <div className="mx-auto max-w-[1100px] px-6 pt-32 pb-32 space-y-24 md:space-y-32">
        <header>
          <p className="text-fg-secondary text-copy">AlKoupon, live website</p>
          <h1 className="mt-6 text-[clamp(2.5rem,7vw,5.25rem)] font-extrabold tracking-[-0.035em] leading-[1.02] text-fg-primary font-syne text-balance max-w-[15ch]">Built for the minute before checkout</h1>
          <p className="mt-8 text-fg-secondary text-xl leading-[1.6] max-w-[56ch] text-pretty">
            The cart is full and the shopper is still deciding. This website for six Gulf countries helps them find an offer, trust it and use it, in Arabic or English.
          </p>
          <div className="mt-10 mb-14 flex flex-wrap gap-4">
            <Link href="/#contact" className={`${BUTTON} bg-(--ak-sun) text-(--ak-ink) focus-visible:outline-(--ak-sun)`}>Start a project<ArrowRight size={18} aria-hidden="true" /></Link>
            <a href={LIVE_URL} target="_blank" rel="noopener noreferrer" className={`${BUTTON} border border-border-strong text-fg-primary focus-visible:outline-accent`}>Visit the live site<ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <WideShot shot={SHOTS.hero} isPriority />
          <dl className="mt-16 grid md:grid-cols-3 gap-10 md:gap-12">
            {SUMMARY.map(({ term, title, text }) => (
              <div key={term}>
                <dt className="text-sm text-fg-secondary">{term}</dt>
                <dd className="mt-2">
                  <p className="text-fg-primary font-syne font-bold text-2xl leading-snug text-balance">{title}</p>
                  <p className="mt-3 text-fg-secondary text-copy leading-[1.6] text-pretty">{text}</p>
                </dd>
              </div>
            ))}
          </dl>
          <dl className="mt-16 pt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-border-hairline">
            {FACTS.map(({ term, detail }) => (
              <div key={term}><dt className="text-fg-secondary text-sm">{term}</dt><dd className="mt-2 text-fg-primary text-copy leading-relaxed text-pretty">{detail}</dd></div>
            ))}
          </dl>
        </header>

        <Section number="01" label="Before and after" title="From a wall of banners to one question" intro="The old home page opened with three ad banners and a slider. Shoppers had to get past them to reach an offer. Now the search comes first, and on a phone the first offer shows without scrolling.">
          <WideShot shot={SHOTS.beforeAfter} />
        </Section>

        <Section number="02" label="Find it" title="Shoppers get there in a few letters" intro="People who arrive with a full cart will not explore. Every way in is short.">
          <div className="space-y-6">
            <WideShot shot={SHOTS.search} />
            <WideShot shot={SHOTS.countries} isZoomedOnPhone />
          </div>
          <div className="mt-12"><PointList points={FIND_POINTS} layout="row" /></div>
        </Section>

        <Section number="03" label="Trust it" title="Proof where people hesitate" intro="Coupon sites are known for codes that don’t work. This one shows its evidence next to the button.">
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">
            <CloseUp shot={SHOTS.receipt} />
            <PointList points={TRUST_POINTS} />
          </div>
        </Section>

        <Section number="04" label="Sell every season" title="A new campaign without a new website" intro="Each season changes the colours, the pattern and the headline font. The cards, buttons and languages stay the same, so a campaign is quicker to launch and easier to look after.">
          <ul className="grid gap-10 md:grid-cols-2">
            {SEASONS.map(({ shot, title, text }) => (
              <li key={title} className="last:md:col-span-2">
                <WideShot shot={shot} />
                <h3 className="mt-5 font-syne font-bold text-xl text-fg-primary">{title}</h3>
                <p className="mt-1 text-copy leading-[1.6] text-fg-secondary text-pretty">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section number="05" label="Bring them back" title="One visit is not the goal" intro="Paying for every visit is expensive. These features give shoppers a reason to come back by themselves.">
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 items-center">
            <PointList points={RETURN_POINTS} />
            <PhonePair shots={[SHOTS.whatsapp, SHOTS.email]} />
          </div>
          <figure className="mt-12">
            <WideShot shot={SHOTS.videos} />
            <figcaption className="mt-4 text-copy text-fg-secondary text-pretty">Short videos in Gulf Arabic. They load only when someone taps play, so they don’t slow the page.</figcaption>
          </figure>
        </Section>

        <Section number="06" label="Get found" title="Useful pages, not only offers" intro="Guides answer the questions people have before they buy, and give search engines and AI assistants something worth showing.">
          <WideShot shot={SHOTS.guides} isZoomedOnPhone />
          <div className="mt-12"><PointList points={FOUND_POINTS} layout="row" /></div>
        </Section>

        <Section number="07" label="Easy to run" title="The team can change it without a designer" intro="A good website has to work for the people behind it too.">
          <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            <PointList points={TEAM_POINTS.slice(0, 2)} />
            <PointList points={TEAM_POINTS.slice(2)} />
          </div>
        </Section>

        <Section number="08" label="Design" title="Three ideas, drawn in Arabic first" intro="A friendly ticket, a market ticket and a daily newspaper. The friendly ticket won: it puts the search first and speaks like a person. Its thick outline became the style of the cards and buttons.">
          <WideShot shot={SHOTS.concepts} />
          <p className="mt-4 text-sm text-fg-secondary">Early concepts, with sample numbers.</p>
        </Section>

        <Section number="09" label="Design system" title="One set of parts for every page" intro="Colours, type and components are decided once and used everywhere. New pages come together faster, and Arabic and English always match.">
          <DesignSystem />
        </Section>

        <Section number="10" label="For your store" title="What this could look like in your business" intro="You may never sell a coupon. The same problems are in every online store.">
          <ul className="border-t border-border-strong">
            {FOR_YOUR_STORE.map(({ here, there }) => (
              <li key={here} className="grid md:grid-cols-2 gap-2 md:gap-12 py-7 border-b border-border-strong">
                <p className="text-copy leading-[1.6] text-fg-secondary text-pretty"><span className="sr-only">On AlKoupon: </span>{here}</p>
                <p className="font-syne font-bold text-xl leading-snug text-fg-primary text-balance"><span className="sr-only">In your store: </span>{there}</p>
              </li>
            ))}
          </ul>
        </Section>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-4">
          <section className="bg-(--ak-sun) text-(--ak-ink) rounded-2xl p-8 md:p-14">
            <h2 className="font-syne font-bold text-[clamp(2rem,4.5vw,3rem)] leading-[1.08] tracking-[-0.02em] text-balance max-w-[16ch]">Want this for your online store?</h2>
            <p className="mt-5 text-copy leading-[1.6] max-w-[44ch] text-pretty">Send me a link to your store. I will tell you the first three things I would improve, in Arabic and in English.</p>
            <Link href="/#contact" className={`${BUTTON} mt-8 bg-(--ak-ink) text-(--ak-on-ink) focus-visible:outline-(--ak-ink)`}>Send your link<ArrowRight size={18} aria-hidden="true" /></Link>
          </section>
          <Link href={`/work/${NEXT_PROJECT.slug}`} className="group flex flex-col justify-end gap-6 p-8 rounded-2xl bg-bg-surface text-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {NEXT_PROJECT.thumbnail && <Image src={NEXT_PROJECT.thumbnail} alt="" width={800} height={600} className="w-full aspect-[4/3] object-cover rounded-xl" />}
            <span>
              <span className="block text-sm text-fg-secondary">Next project</span>
              <span className="mt-1 flex items-center justify-between gap-4 font-syne font-bold text-2xl group-hover:underline underline-offset-4">{NEXT_PROJECT.title}<ArrowRight size={20} aria-hidden="true" /></span>
              <span className="block mt-1 text-sm text-fg-secondary">{NEXT_PROJECT.type}</span>
            </span>
          </Link>
        </div>
      </div>
    </main>
  );
}
