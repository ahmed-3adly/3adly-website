import { HOME_COPY, type Language } from "./content";
import { MeetingLogo } from "./MeetingLogo";

export function SiteEnd({ language }: { language: Language }) {
  const { name, credit } = HOME_COPY[language];

  return (
    <div className="hm-end">
      <p>© {new Date().getFullYear()} {name}. {credit}</p>
      <MeetingLogo />
    </div>
  );
}
