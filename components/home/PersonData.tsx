import { SITE_URL } from "@/lib/site";

import { BEHANCE_URL, EMAIL, LINKEDIN_URL } from "./content";

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ahmed Adly",
  alternateName: "أحمد عدلي",
  jobTitle: "Senior Product Designer",
  url: SITE_URL,
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
  worksFor: { "@type": "Organization", name: "Extreme Solution" },
  knowsLanguage: ["ar", "en"],
  sameAs: [LINKEDIN_URL, BEHANCE_URL],
};

/** Tells search engines and AI tools who this site is about. */
export function PersonData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />;
}
