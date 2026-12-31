import type { ReactNode } from "react";

import { CodeProof } from "./CodeProof";
import { getJobs, HOME_COPY, type Language } from "./content";
import { ScreensProof } from "./ScreensProof";
import { SitesProof } from "./SitesProof";

export function AboutMe({ language }: { language: Language }) {
  const { aboutTitle, about, chapters } = HOME_COPY[language];
  const [now, director, designer, developer, founder] = getJobs(language);
  const story: { id: string; jobs: typeof now[]; proof: ReactNode }[] = [
    { id: "code", jobs: [founder, developer], proof: <CodeProof /> },
    { id: "sites", jobs: [designer, director], proof: <SitesProof alt={chapters.sitesAlt} /> },
    { id: "company", jobs: [now], proof: <ScreensProof alt={chapters.screensAlt} /> },
  ];
  const years = [chapters.code, chapters.sites, chapters.company];

  return (
    <section id="about" className="hm-wrap hm-about">
      <div className="hm-grid">
        <h2>{aboutTitle}</h2>
        <p>{about}</p>
      </div>
      <ol>
        {story.map(({ id, jobs, proof }, index) => (
          <li key={id} data-chapter={id} className="hm-grid">
            <div className="hm-chapter">
              <h3>{years[index]}</h3>
              {jobs.map((job) => (
                <div key={job.id} className="hm-job">
                  <h4>{job.role}</h4>
                  <p className="hm-place">{job.company}{chapters.comma}<span className="hm-years">{job.yearRange}</span></p>
                  <p>{job.description}</p>
                </div>
              ))}
            </div>
            {proof}
          </li>
        ))}
      </ol>
    </section>
  );
}
