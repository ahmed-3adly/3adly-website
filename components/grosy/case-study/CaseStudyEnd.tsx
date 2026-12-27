import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CaseStudyEndProps { next: { slug: string; title: string; type: string; thumbnail: string } }

export function CaseStudyEnd({ next }: CaseStudyEndProps) {
  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-px">
      <section className="bg-(--g-lemon) text-(--g-aubergine) p-8 md:p-14">
        <h2 className="font-syne font-bold text-[clamp(2rem,4.5vw,3rem)] leading-[1.08] tracking-[-0.02em] text-balance max-w-[16ch]">Need an app or website in Arabic and English?</h2>
        <p className="mt-5 text-copy leading-[1.6] max-w-[44ch] text-pretty">I design both versions together, from the first screens to a prototype you can tap through.</p>
        <Link href="/#contact" className="mt-8 inline-flex items-center gap-2 min-h-12 px-6 bg-(--g-aubergine) text-(--g-on-dark) text-copy font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--g-aubergine)">Start a project<ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
      <Link href={`/work/${next.slug}`} className="group flex flex-col justify-between gap-8 p-8 bg-bg-surface text-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
        <Image src={next.thumbnail} alt="" width={800} height={600} loading="lazy" className="w-full aspect-[4/3] object-cover" />
        <span>
          <span className="block text-sm text-fg-secondary">Next project</span>
          <span className="mt-1 flex items-center justify-between gap-4 font-syne font-bold text-2xl group-hover:underline underline-offset-4">{next.title}<ArrowRight size={20} aria-hidden="true" /></span>
          <span className="block mt-1 text-sm text-fg-secondary">{next.type}</span>
        </span>
      </Link>
    </div>
  );
}
