import Link from "next/link";
import { ArrowRight } from "lucide-react";

const SERVICES = [
  {
    name: "Apps and websites in two languages",
    summary: "Arabic is designed from the start, not flipped at the end. Menus, forms, numbers and long words work in both directions.",
    includes: ["Every screen in Arabic and English", "Phone and desktop sizes", "A clickable version to try before you build"],
    example: { href: "/work/grosy-app", label: "See Grosy" },
  },
  {
    name: "Online store design or redesign",
    summary: "Help shoppers find a product, trust it and pay without getting stuck. For a new store or one that needs a better look.",
    includes: ["Home, search and product pages", "Basket and checkout", "Season and offer pages"],
    example: { href: "/work/alkoupon", label: "See AlKoupon" },
  },
  {
    name: "Design systems",
    summary: "One set of colours, type and components, so every new page matches and your team works from the same parts.",
    includes: ["Components for both languages", "Colour contrast checks", "Clear rules for your developers"],
    example: { href: "/work/alkoupon#design-system", label: "See AlKoupon’s design system" },
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-accent mb-4 font-mono">02 — Services</p>
        <h2 className="font-syne font-bold text-[clamp(2rem,5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-fg-primary text-balance">What I can do for you</h2>
        <ul className="mt-14 border-t border-border-strong">
          {SERVICES.map(({ name, summary, includes, example }) => (
            <li key={name} className="grid lg:grid-cols-[1fr_1.1fr_1fr] gap-x-12 gap-y-6 py-10 border-b border-border-strong">
              <h3 className="font-syne font-bold text-2xl md:text-[1.75rem] leading-[1.2] text-fg-primary text-balance">{name}</h3>
              <div>
                <p className="text-copy leading-[1.6] text-fg-secondary text-pretty">{summary}</p>
                <Link href={example.href} className="mt-4 inline-flex items-center gap-2 min-h-11 font-semibold text-fg-primary underline underline-offset-4 decoration-border-strong hover:decoration-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  {example.label}<ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <ul className="space-y-2 text-copy leading-[1.5] text-fg-primary list-disc pl-5 marker:text-accent">
                {includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
