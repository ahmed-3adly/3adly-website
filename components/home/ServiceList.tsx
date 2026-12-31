import Link from "next/link";
import type { ReactNode } from "react";

import { HOME_COPY, type Language } from "./content";
import { MirrorBoard } from "./MirrorBoard";
import { SeasonStack } from "./SeasonStack";
import { SystemBoard } from "./SystemBoard";

export function ServiceList({ language }: { language: Language }) {
  const { servicesTitle, services } = HOME_COPY[language];
  const { languages, stores, systems } = services;
  const proofs: { id: string; text: typeof languages; proof: ReactNode }[] = [
    { id: "languages", text: languages, proof: <MirrorBoard language={language} /> },
    { id: "stores", text: stores, proof: <SeasonStack alt={stores.proofAlt} /> },
    { id: "systems", text: systems, proof: <SystemBoard alt={systems.proofAlt} /> },
  ];

  return (
    <section id="services" className="hm-wrap hm-services">
      <h2>{servicesTitle}</h2>
      <ul className="hm-grid">
        {proofs.map(({ id, text, proof }) => (
          <li key={id} data-service={id}>
            <div className="hm-offer">
              <h3>{text.name}</h3>
              <p>{text.summary}</p>
              <Link href={text.href} className="hm-link">{text.action}</Link>
            </div>
            {proof}
          </li>
        ))}
      </ul>
    </section>
  );
}
