import { Mail } from "lucide-react";

import { BEHANCE_URL, EMAIL, HOME_COPY, LINKEDIN_URL, type Language } from "./content";
import { CopyEmail } from "./CopyEmail";
import { MeetingLogo } from "./MeetingLogo";

export function ContactMe({ language }: { language: Language }) {
  const { contactTitle, contactText, copy, name, credit } = HOME_COPY[language];

  return (
    <footer id="contact" className="hm-contact">
      <div className="hm-wrap">
        <h2>{contactTitle}</h2>
        <p>{contactText}</p>
        <div className="hm-actions">
          <a href={`mailto:${EMAIL}`} className="hm-button"><Mail size={18} aria-hidden="true" /><bdi>{EMAIL}</bdi></a>
          <CopyEmail email={EMAIL} labels={copy} />
        </div>
        <div className="hm-profiles">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hm-link">LinkedIn</a>
          <a href={BEHANCE_URL} target="_blank" rel="noopener noreferrer" className="hm-link">Behance</a>
        </div>
        <div className="hm-end">
          <p>© {new Date().getFullYear()} {name}. {credit}</p>
          <MeetingLogo />
        </div>
      </div>
    </footer>
  );
}
