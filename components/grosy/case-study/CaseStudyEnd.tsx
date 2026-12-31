import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { NextProject } from "@/components/work/NextProject";

export function CaseStudyEnd({ after }: { after: string }) {
  return (
    <div className="grid gap-8">
      <section className="bg-(--g-lemon) text-(--g-aubergine) rounded-3xl p-8 md:p-14">
        <h2 className="font-syne font-semibold text-[clamp(2rem,4.5vw,3rem)] leading-[1.08] tracking-[-0.02em] text-balance max-w-[16ch]">Need an app or website in Arabic and English?</h2>
        <p className="mt-5 text-copy leading-[1.6] max-w-[44ch] text-pretty">I design both versions together, from the first screens to a prototype you can tap through.</p>
        <Link href="/#contact" className="mt-8 inline-flex items-center gap-2 min-h-12 px-6 rounded-xl bg-(--g-aubergine) text-(--g-on-dark) text-copy font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--g-aubergine)">Start a project<ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
      <NextProject after={after} />
    </div>
  );
}
