import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AdlyLogo } from "./AdlyLogo";
import { HOME_COPY, HOME_PATHS, type Language } from "./content";
import { LanguageLink } from "./LanguageLink";

interface HomeHeaderProps {
  language: Language;
  /** Project pages are only in English, so they offer the way back instead of a language. */
  isProject?: boolean;
}

export function HomeHeader({ language, isProject = false }: HomeHeaderProps) {
  const { home, menu, links } = HOME_COPY[language];
  const other: Language = language === "en" ? "ar" : "en";

  return (
    <header className="hm-header">
      <div className="hm-wrap">
        <Link href={HOME_PATHS[language]} aria-label={home} className="hm-home"><AdlyLogo /></Link>
        <nav aria-label={menu}>
          {Object.entries(links).map(([id, label]) => <a key={id} href={isProject ? `${HOME_PATHS[language]}#${id}` : `#${id}`}>{label}</a>)}
        </nav>
        {isProject
          ? <Link href="/#work" className="hm-flip"><ArrowLeft size={18} aria-hidden="true" />All work</Link>
          : <LanguageLink href={HOME_PATHS[other]} lang={other} label={other === "ar" ? "العربية" : "English"} />}
      </div>
    </header>
  );
}
