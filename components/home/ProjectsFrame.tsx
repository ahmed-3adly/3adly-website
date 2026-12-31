import type { ReactNode } from "react";

import { HomeHeader } from "./HomeHeader";
import { SiteEnd } from "./SiteEnd";
import "./tokens.css";
import "./home.css";

/** The site header and end around every project page, so a project never looks like another website. */
export function ProjectsFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="hm hm-frame" lang="en"><HomeHeader language="en" isProject /></div>
      {children}
      <footer className="hm hm-frame" lang="en"><div className="hm-contact hm-contact-short"><div className="hm-wrap"><SiteEnd language="en" /></div></div></footer>
    </>
  );
}
