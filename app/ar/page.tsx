import type { Metadata } from "next";

import { HOME_COPY } from "@/components/home/content";
import { HomePage } from "@/components/home/HomePage";

const { title, description } = HOME_COPY.ar;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ar", languages: { en: "/", ar: "/ar", "x-default": "/" } },
};

export default function ArabicHomePage() {
  return <HomePage language="ar" />;
}
