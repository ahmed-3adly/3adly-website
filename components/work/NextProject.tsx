import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import projectsData from "@/data/projects.json";
import type { Project } from "@/types";

const projects = projectsData as Project[];

export function NextProject({ after }: { after: string }) {
  const { slug, title, type, thumbnail } = projects[(projects.findIndex((project) => project.slug === after) + 1) % projects.length];

  return (
    <Link href={`/work/${slug}`} className="group mt-6 grid sm:grid-cols-[1fr_minmax(0,360px)] items-center gap-6 md:gap-12 p-4 rounded-3xl bg-bg-surface text-fg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
      <span className="p-4 md:ps-8">
        <span className="block text-fg-secondary">Next project</span>
        <span className="mt-2 flex items-center gap-3 font-syne font-semibold text-[1.75rem] leading-tight group-hover:underline underline-offset-4">{title}<ArrowRight size={24} aria-hidden="true" className="shrink-0" /></span>
        <span className="block mt-2 text-fg-secondary">{type}</span>
      </span>
      <Image src={thumbnail} alt="" width={1600} height={1200} sizes="(max-width: 640px) 100vw, 360px" className="w-full aspect-[4/3] object-cover rounded-xl" />
    </Link>
  );
}
