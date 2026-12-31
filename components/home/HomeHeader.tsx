import Link from "next/link";

import { AdlyLogo } from "./AdlyLogo";
import { HOME_COPY, HOME_PATHS, type Language } from "./content";
import { LanguageLink } from "./LanguageLink";

export function HomeHeader({ language }: { language: Language }) {
  const { home, menu, links } = HOME_COPY[language];
  const other: Language = language === "en" ? "ar" : "en";

  return (
    <header className="hm-header">
      <div className="hm-wrap">
        <Link href={HOME_PATHS[language]} aria-label={home} className="hm-home"><AdlyLogo /></Link>
        <nav aria-label={menu}>
          {Object.entries(links).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <LanguageLink href={HOME_PATHS[other]} lang={other} label={other === "ar" ? "العربية" : "English"} />
      </div>
    </header>
  );
}
