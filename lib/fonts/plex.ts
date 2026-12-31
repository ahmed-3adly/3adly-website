import localFont from "next/font/local";

export const plex = localFont({
  src: "../../assets/fonts/plex-sans.woff2",
  weight: "100 700",
  variable: "--font-plex",
  display: "swap",
});

export const plexArabic = localFont({
  src: [
    { path: "../../assets/fonts/plex-arabic-400.woff2", weight: "400" },
    { path: "../../assets/fonts/plex-arabic-500.woff2", weight: "500" },
  ],
  variable: "--font-plex-arabic",
  display: "swap",
});
