import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Alexandria } from "next/font/google";

const alexandria = Alexandria({ subsets: ["arabic"], weight: ["600"], display: "swap" });

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
];

const SHOWCASE = [
  { href: "/work/alkoupon", src: "/work/alkoupon/hero.webp", name: "AlKoupon", kind: "Shopping website", alt: "AlKoupon website in English on desktop and in Arabic on a phone", shape: "aspect-video" },
  { href: "/work/grosy-app", src: "/work/grosy/thumbnail.jpg", name: "Grosy", kind: "Grocery app concept", alt: "Grosy app home screen in English and in Arabic", shape: "aspect-[4/3]" },
];

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function Hero() {
  return (
    <section id="hero" className="px-6 md:px-10 pb-12">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between gap-6 py-5">
          <p className="font-bold text-lg text-fg-primary">Ahmed Adly</p>
          <nav aria-label="Main" className="flex items-center gap-7 text-copy">
            {LINKS.map(({ href, label }) => (
              <a key={href} href={href} className={`hidden md:inline-flex items-center min-h-11 text-fg-secondary hover:text-fg-primary transition-colors ${FOCUS}`}>{label}</a>
            ))}
            <a href="#contact" className={`inline-flex items-center min-h-11 px-5 rounded-full border border-border-strong font-semibold text-fg-primary hover:bg-bg-surface transition-colors ${FOCUS}`}>Contact</a>
          </nav>
        </header>

        <div className="pt-12 md:pt-16 pb-12 md:pb-14">
          <h1 className="font-syne font-bold text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.04] tracking-[-0.03em] text-fg-primary text-balance max-w-[17ch]">
            I design apps, websites and online stores in Arabic and English
          </h1>
          <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-8 lg:items-end">
            <div>
              <p lang="ar" dir="rtl" className={`${alexandria.className} w-fit text-xl md:text-2xl leading-[1.6] text-balance text-fg-primary`}>
                أصمّم التطبيقات والمواقع والمتاجر الإلكترونية
              </p>
              <p className="mt-4 text-copy leading-[1.6] text-fg-secondary max-w-[52ch] text-pretty">
                For businesses whose customers use both languages. 19+ years of experience and 50+ products shipped.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className={`inline-flex items-center gap-2 min-h-12 px-5 sm:px-6 rounded-full bg-accent-strong hover:brightness-110 font-semibold text-fg-primary transition ${FOCUS}`}>
                Start a project<ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#work" className={`inline-flex items-center min-h-12 px-5 sm:px-6 rounded-full border border-border-strong font-semibold text-fg-primary hover:bg-bg-surface transition-colors ${FOCUS}`}>See my work</a>
            </div>
          </div>
        </div>

        <ul className="hero-showcase grid md:grid-cols-[1.5fr_1fr] gap-4">
          {SHOWCASE.map(({ href, src, name, kind, alt, shape }) => (
            <li key={href}>
              <Link href={href} className={`group block rounded-2xl ${FOCUS}`}>
                <span className={`relative block ${shape} md:aspect-auto md:h-96 overflow-hidden rounded-2xl bg-bg-surface`}>
                  <Image src={src} alt={alt} fill priority sizes="(max-width: 768px) 100vw, 60vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]" />
                </span>
                <span className="mt-3 flex items-center justify-between gap-4 text-copy">
                  <span className="font-semibold text-fg-primary group-hover:underline underline-offset-4">{name}</span>
                  <span className="text-fg-secondary">{kind}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
