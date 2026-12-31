import type { MetadataRoute } from "next";

import projects from "@/data/projects.json";
import { SITE_URL } from "@/lib/site";

const HOME_LANGUAGES = { languages: { en: SITE_URL, ar: `${SITE_URL}/ar` } };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, alternates: HOME_LANGUAGES },
    { url: `${SITE_URL}/ar`, alternates: HOME_LANGUAGES },
    ...projects.map(({ slug }) => ({ url: `${SITE_URL}/work/${slug}` })),
  ];
}
