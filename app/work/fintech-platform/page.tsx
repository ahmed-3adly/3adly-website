import type { Metadata } from "next";
import Link from "next/link";
import { Barlow } from "next/font/google";
import { ArrowRight } from "lucide-react";

import { Assistant } from "@/components/throughline/Assistant";
import { CreateReconciliation } from "@/components/throughline/CreateReconciliation";
import { Frame } from "@/components/throughline/Frame";
import { BrandBoard } from "@/components/throughline/story/BrandBoard";
import { CHANGES, DEBATES, FACTS, LESSONS } from "@/components/throughline/story/content";
import { FeatureNetwork } from "@/components/throughline/story/FeatureNetwork";
import { MoneySteps } from "@/components/throughline/story/MoneySteps";
import { Setup } from "@/components/throughline/story/Setup";
import { Stop } from "@/components/throughline/story/Stop";
import { MappingView } from "@/components/throughline/views/MappingView";
import { ReviewView } from "@/components/throughline/views/ReviewView";
import { RunView } from "@/components/throughline/views/RunView";
import { TransactionsView } from "@/components/throughline/views/TransactionsView";
import { Workspace } from "@/components/throughline/Workspace";
import { FloatingNav } from "@/components/ui/FloatingNav";
import projects from "@/data/projects.json";
import "@/components/throughline/throughline.css";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-barlow", display: "swap" });

const SLUG = "fintech-platform";
const LINKEDIN_URL = "https://www.linkedin.com/in/3adly/";
const NEXT_PROJECT = projects[(projects.findIndex(({ slug }) => slug === SLUG) + 1) % projects.length];

export const metadata: Metadata = {
  title: "Throughline, fintech case study — Ahmed Adly",
  description: "How I designed a platform where AI reconciles any two money sources across several bank accounts: the money flow, the hard decisions, the disagreements and a working product to try.",
};

export default function ThroughlineCaseStudyPage() {
  return (
    <main className={`${barlow.variable} min-h-screen bg-bg-canvas`}>
      <FloatingNav />
      <div className="mx-auto max-w-[1280px] px-6 pt-32 pb-32">
        <header className="mb-14 grid lg:grid-cols-[1.5fr_1fr] items-end gap-8 lg:gap-20">
          <h1 className="text-[clamp(2.6rem,6.6vw,5.5rem)] font-extrabold tracking-[-0.045em] leading-[0.98] text-fg-primary font-syne text-balance">Follow the money, from every source</h1>
          <p className="text-fg-secondary text-xl leading-[1.55] text-pretty">Throughline lines up sales records, payment providers, several bank accounts and the ledger, then AI matches the payments and explains the gaps. Open any menu below, the product works.</p>
        </header>
        <Workspace />

        <div className="tl-route pt-24 md:pt-32 space-y-24 md:space-y-36">
          <dl className="tl-route-text max-w-[860px]">
            {FACTS.map(({ term, detail }) => (
              <div key={term} className="grid sm:grid-cols-[9rem_1fr] gap-1 py-4 border-b border-border-strong first:border-t"><dt className="text-fg-secondary text-copy">{term}</dt><dd className="text-fg-primary text-copy leading-relaxed text-pretty">{detail}</dd></div>
            ))}
          </dl>

          <Stop title="The hard part was the money, not the screens" intro="A sale and its bank deposit almost never look the same. I had to understand each step between them before I could connect the features. Pick a stop.">
            <MoneySteps />
          </Stop>

          <Stop title="Any source against any other" intro="Money never sits in one bank. A company has several accounts, providers and files, so a reconciliation is a pair: Source A and Source B, with its own schedule and limits. Pick two.">
            <Frame label="New reconciliation, working"><CreateReconciliation /></Frame>
          </Stop>

          <Stop title="Every feature sits where the money is" intro="The product has many features. The menu follows the money flow, so people always know where they are and reach a task in a few steps.">
            <FeatureNetwork />
          </Stop>

          <Stop title="Then real data arrived" intro="The first phase ran on sample data, so I controlled what every table showed. Real bank accounts and transactions broke that. Switch between key data and all data: both fit, and nothing scrolls sideways.">
            <Frame label="Transactions table, working"><TransactionsView /></Frame>
            <div className="tl-route-text mt-14 grid md:grid-cols-2 gap-x-16 gap-y-12">
              {DEBATES.map(({ topic, theirs, mine, result }) => (
                <article key={topic}>
                  <h3 className="font-syne font-bold text-2xl text-fg-primary">{topic}</h3>
                  <p className="mt-3 text-copy leading-[1.6] text-fg-secondary text-pretty">{theirs} {mine}</p>
                  <p className="mt-3 text-copy leading-[1.6] text-fg-primary text-pretty">{result}</p>
                </article>
              ))}
            </div>
          </Stop>

          <Stop title="“Matched” needs a reason" intro="AI suggests the match, but a finance person signs for it. So every suggestion shows Source A, Source B and the evidence. Untick a payout and Approve locks.">
            <Frame label="Match review, working"><ReviewView /></Frame>
          </Stop>

          <Stop title="Ask the agent that did the work" intro="Conductor built the ledger and ran the matching, so it can answer for both. It names the data it checked, and says so when it does not know. Pick a question or type a word.">
            <Frame label="AI agent, working"><Assistant /></Frame>
          </Stop>

          <Stop title="Ask only what the file can’t answer" intro="A wrong date format breaks every match after it. The system fills in the clear columns and stops where a value could mean two things.">
            <Frame label="File mapping, working"><MappingView /></Frame>
          </Stop>

          <Stop title="Every automatic match leaves a trail" intro="The AI matches most payments alone. An auditor can pick any pair and see which step ran, what it matched, what it left for a person, and why the two totals differ.">
            <Frame label="Run audit"><RunView /></Frame>
          </Stop>

          <Stop title="The AI agent builds the books" intro="People answer two questions. Then Conductor builds the accounts and the ledger, and runs the first reconciliation. The map grows with each step, and nothing is created before a person approves it.">
            <Setup />
          </Stop>

          <Stop title="Fourteen months, and the plan kept moving" intro="I worked in phases. Each phase brought a new feature or a business change. These changed the design most.">
            <ul className="tl-route-text">
              {CHANGES.map(({ change, effect }) => (
                <li key={change} className="grid md:grid-cols-2 gap-2 md:gap-16 py-6 border-b border-border-strong first:border-t">
                  <h3 className="font-syne font-bold text-xl leading-snug text-fg-primary text-balance">{change}</h3>
                  <p className="text-copy leading-[1.6] text-fg-secondary text-pretty">{effect}</p>
                </li>
              ))}
            </ul>
          </Stop>

          <Stop id="design-system" title="A brand with a job to do" intro="Money moves from different places to one destination, like a transit network. So the brand and the interface use the same signs.">
            <BrandBoard />
          </Stop>

          <Stop title="What I would do differently" intro="These screens are my improved version of the original. They have not been tested with finance teams yet.">
            <div className="tl-route-text max-w-[860px] space-y-8">
              {LESSONS.map(({ title, text }) => <p key={title} className="text-copy leading-[1.6] text-fg-secondary text-pretty"><strong className="block font-syne font-bold text-xl text-fg-primary">{title}</strong>{text}</p>)}
            </div>
          </Stop>

          <section className="max-md:-mx-3 rounded-[16px] rounded-tl-none bg-[#ffc917] text-[#161a18] p-8 md:p-14">
            <h2 className="font-syne font-bold text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] tracking-[-0.03em] text-balance max-w-[18ch]">Hiring for a complex product?</h2>
            <p className="mt-5 text-copy font-medium leading-[1.6] max-w-[46ch] text-pretty">I can walk you through the decisions behind this project, including the ones I got wrong.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className="inline-flex items-center gap-2 min-h-12 px-6 rounded-[10px] text-copy font-semibold bg-[#161a18] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161a18]">Contact me<ArrowRight size={18} aria-hidden="true" /></Link>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-12 px-6 rounded-[10px] text-copy font-semibold ring-1 ring-inset ring-[#161a18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161a18]">LinkedIn</a>
            </div>
          </section>
        </div>

        <Link href={`/work/${NEXT_PROJECT.slug}`} className="group max-md:-mx-3 mt-4 flex items-center justify-between gap-6 px-8 py-7 md:px-14 rounded-[16px] bg-bg-surface text-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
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
