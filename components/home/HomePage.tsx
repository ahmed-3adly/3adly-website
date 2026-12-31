
import { AboutMe } from "./AboutMe";
import { alexandria } from "@/lib/fonts/alexandria";
import { ContactMe } from "./ContactMe";
import type { Language } from "./content";
import { HomeHeader } from "./HomeHeader";
import { Intro } from "./Intro";
import { PersonData } from "./PersonData";
import { ServiceList } from "./ServiceList";
import { WorkGrid } from "./WorkGrid";
import "./tokens.css";
import "./home.css";

export function HomePage({ language }: { language: Language }) {
  return (
    <div className={`hm ${alexandria.variable}`} lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <PersonData />
      <HomeHeader language={language} />
      <main>
        <Intro language={language} />
        <WorkGrid language={language} />
        <ServiceList language={language} />
        <AboutMe language={language} />
      </main>
      <ContactMe language={language} />
    </div>
  );
}
