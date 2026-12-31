import { MESSAGES } from "./onboarding/content";
import type { Campus } from "./useCampus";

export function MessageSwitches({ campus }: { campus: Campus }) {
  const { quiet, setQuiet } = campus;
  return (
    <ul className="cp-checks cp-switches">
      {MESSAGES.map(({ service, name, example }) => (
        <li key={service}><label><span><strong>{name}</strong><small>{example}</small></span><input type="checkbox" role="switch" checked={!quiet.includes(service)} onChange={() => setQuiet(quiet.includes(service) ? quiet.filter((other) => other !== service) : [...quiet, service])} /></label></li>
      ))}
    </ul>
  );
}
