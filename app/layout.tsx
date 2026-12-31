import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { generalSans, geistMono } from "@/lib/fonts/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  twitter: { card: "summary_large_image" },
  title: "Ahmed Adly | App, website and online store design in Arabic and English",
  description:
    "I design apps, websites and online stores in Arabic and English. 20 years on the web and more than 50 products shipped.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${generalSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
