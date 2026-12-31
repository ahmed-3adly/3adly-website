"use client";

import { useEffect, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface LanguageLinkProps {
  href: string;
  lang: string;
  label: string;
}

/** Set while the page turns. The new page calls it once it is on screen. */
let finishTurn: (() => void) | null = null;

export function LanguageLink({ href, lang, label }: LanguageLinkProps) {
  const router = useRouter();

  useEffect(() => {
    finishTurn?.();
    finishTurn = null;
  }, []);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const isNewTab = event.metaKey || event.ctrlKey || event.shiftKey;
    const canTurn = "startViewTransition" in document && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isNewTab || !canTurn) return;

    event.preventDefault();
    document.startViewTransition(() => new Promise<void>((resolve) => {
      finishTurn = resolve;
      router.push(href, { scroll: false });
    }));
  };

  return <Link href={href} hrefLang={lang} lang={lang} scroll={false} onClick={handleClick} className="hm-flip">{label}</Link>;
}
