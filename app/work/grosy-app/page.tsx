import type { Metadata } from "next";
import { Alexandria } from "next/font/google";

import { FloatingNav } from "@/components/ui/FloatingNav";
import { AppIcon } from "@/components/grosy/AppIcon";
import { REVIEW_TOTAL, SOURCES, WIDGET_SOURCES } from "@/components/grosy/case-study/content";
import { CaseStudyEnd } from "@/components/grosy/case-study/CaseStudyEnd";
import { DesignSystem } from "@/components/grosy/case-study/DesignSystem";
import { IntroStage } from "@/components/grosy/case-study/IntroStage";
import { NavigationStudy } from "@/components/grosy/case-study/NavigationStudy";
import { OnboardingShowcase } from "@/components/grosy/case-study/OnboardingShowcase";
import { PainPoints } from "@/components/grosy/case-study/PainPoints";
import { PhotoCredits } from "@/components/grosy/case-study/PhotoCredits";
import { ProductFacts } from "@/components/grosy/case-study/ProductFacts";
import { PrototypeLab } from "@/components/grosy/case-study/PrototypeLab";
import { ScreenGallery } from "@/components/grosy/case-study/ScreenGallery";
import { Section } from "@/components/grosy/case-study/Section";
import { Summary } from "@/components/grosy/case-study/Summary";
import { WidgetShowcase } from "@/components/grosy/case-study/WidgetShowcase";
import { GrosyPhone } from "@/components/grosy/GrosyPhone";
import { grosyTheme } from "@/components/grosy/tokens";
import projects from "@/data/projects.json";
import "@/components/grosy/grosy.css";

const alexandria = Alexandria({ subsets: ["arabic", "latin"], variable: "--font-grosy", display: "swap" });
const SLUG = "grosy-app";
const NEXT_PROJECT = projects[(projects.findIndex(({ slug }) => slug === SLUG) + 1) % projects.length];
const ICON_SIZES = [96, 60, 40, 24];
const FACTS = [
  { term: "Project", detail: "Self-initiated redesign, 2026. New name and brand, because company policy keeps the original app private." },
  { term: "Work", detail: "Research, UX, UI, icon, motion, prototype" },
  { term: "Market", detail: "Kuwait, in Arabic and English" },
  { term: "Built with", detail: "React and Motion" },
];
const NEXT_TESTS = [
  "Watch five to eight shoppers in Kuwait place an order, half of them in Arabic.",
  "Check whether “Closest match” is the right default when something runs out.",
  "Measure repeat orders, orders with a missing item, and support contacts per 100 orders.",
];

export const metadata: Metadata = {
  title: "Grosy, a bilingual grocery app concept — Ahmed Adly",
  description: "A concept grocery app for Kuwait in Arabic and English, with honest stock, totals and delivery times. Includes a working prototype.",
};

export default function GrosyCaseStudyPage() {
  return (
    <main className={`${alexandria.variable} min-h-screen bg-bg-canvas`} style={grosyTheme}>
      <FloatingNav />
      <header className="mx-auto max-w-[1100px] px-6 pt-32">
        <div className="flex items-center gap-5 mb-8">
          <AppIcon size={72} />
          <p className="text-fg-secondary text-copy leading-relaxed">Grosy<br />Self-initiated redesign</p>
        </div>
        <h1 className="text-[clamp(2.5rem,7vw,5.25rem)] font-extrabold tracking-[-0.035em] leading-[1.02] text-fg-primary font-syne text-balance max-w-[15ch]">Groceries, without the guessing</h1>
        <p className="mt-8 mb-14 text-fg-secondary text-xl leading-[1.6] max-w-[56ch] text-pretty">
          A grocery app for Kuwait, designed in Arabic and English together. It is honest about stock, fees and delivery time before you pay.
        </p>
      </header>
      <div className="grosy-hero-phones">
        <GrosyPhone lang="en" shopper="member" screen="home" stillLabel="Grosy home screen in English" />
        <GrosyPhone lang="ar" shopper="member" screen="home" stillLabel="Grosy home screen in Arabic" />
      </div>
      <div className="mx-auto max-w-[1100px] px-6 pt-16 pb-32 space-y-24 md:space-y-32">
        <div className="space-y-16">
        <Summary />
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-border-hairline">
          {FACTS.map(({ term, detail }) => (
            <div key={term}><dt className="text-fg-secondary text-sm">{term}</dt><dd className="mt-2 text-fg-primary text-copy leading-relaxed text-pretty">{detail}</dd></div>
          ))}
        </dl>
        </div>
        <Section number="01" label="Research" title="Shoppers forgive a lot, but not surprises" intro={`This project started with an analysis of ${REVIEW_TOTAL} public App Store reviews, in Arabic and English, from five grocery and delivery apps used in the region. The complaints were rarely about how an app looks. They were about finding out too late.`}>
          <PainPoints />
          <p className="mt-8 text-fg-secondary text-sm leading-[1.6] max-w-[58ch]">
            Limits: reviewers are often the unhappiest customers, some reviews are about restaurant orders, and themes were tagged once, from the opening lines of each review. These are patterns, not market figures. No interviews or usability tests were done. Collected 27 December 2026 from the Kuwait, UAE and Egypt stores.
          </p>
          <p className="mt-4 text-sm text-fg-secondary flex flex-wrap gap-x-6">
            {SOURCES.map(({ label, href }) => <a key={href} href={href} className="inline-flex items-center min-h-11 underline underline-offset-4 hover:text-fg-primary" target="_blank" rel="noreferrer">{label}</a>)}
          </p>
        </Section>
        <Section id="prototype" number="02" label="Speed" title="Count the taps yourself" intro="A guest can order without creating an account. A returning shopper starts from their usual basket. The phone below works, so try both.">
          <PrototypeLab />
        </Section>
        <Section number="03" label="Navigation" title="One screen for the whole shop" intro="A supermarket has more shelves than a phone has room. This is the main design problem in the project: how to reach any product without getting lost in category pages.">
          <NavigationStudy />
        </Section>
        <Section number="04" label="Product facts" title="Turn the pack over" intro="In a shop, people pick a product up and read the back. Online, a photo and a price leave them guessing. The product page answers the same questions the pack does.">
          <ProductFacts />
        </Section>
        <Section number="05" label="Widgets" title="Useful before the app opens" intro="Apple suggests starting live tracking as soon as a delivery order is placed, and Instacart already lets shoppers choose replacements from it. Grosy uses that idea for its two most common moments. Both widgets below respond to taps.">
          <WidgetShowcase />
          <p className="mt-10 text-sm text-fg-secondary flex flex-wrap gap-x-6">
            {WIDGET_SOURCES.map(({ label, href }) => <a key={href} href={href} className="inline-flex items-center min-h-11 underline underline-offset-4 hover:text-fg-primary" target="_blank" rel="noreferrer">{label}</a>)}
          </p>
        </Section>
        <Section number="06" label="Logo and intro" title="A G you could pick from a tree" intro="The letter is one round stroke with a leaf at its opening. It keeps its shape at 24 pixels, and it isn’t mirrored in the Arabic app.">
          <div className="grid md:grid-cols-[300px_1fr] gap-12 items-end">
            <AppIcon size={300} hasGuides />
            <div className="space-y-10">
              <div className="flex flex-wrap items-end gap-6">{ICON_SIZES.map((size) => <AppIcon key={size} size={size} />)}</div>
              <div className="flex flex-wrap gap-6"><AppIcon size={96} theme="light" /><AppIcon size={96} theme="mono" /></div>
            </div>
          </div>
          <IntroStage />
        </Section>
        <Section number="07" label="Onboarding" title="Onboarding that fills a basket" intro="Most shoppers come back every week and need almost no setup, so I compared eight common onboarding patterns against that. Two fit: a single welcome screen, and letting the products do the talking.">
          <OnboardingShowcase />
        </Section>
        <Section number="08" label="Key screens" title="From search to doorstep" intro="Four screens that answer the complaints above. Switch the language to see how each one turns around.">
          <ScreenGallery />
        </Section>
        <Section number="09" label="Design system" title="Small enough to remember" intro="Every value below is the one used in the prototype.">
          <DesignSystem />
        </Section>
        <Section number="10" label="Next" title="What I would test before launch" intro="This is a concept, so it has no results to report. These are the first questions I would put to real shoppers.">
          <ol className="border-t border-border-hairline">
            {NEXT_TESTS.map((test, index) => (
              <li key={test} className="flex gap-6 py-5 border-b border-border-hairline text-fg-primary text-copy leading-relaxed"><span className="text-fg-secondary tabular-nums">{index + 1}</span><span className="max-w-[54ch] text-pretty">{test}</span></li>
            ))}
          </ol>
        </Section>
        <PhotoCredits />
        <CaseStudyEnd next={NEXT_PROJECT} />
      </div>
    </main>
  );
}
