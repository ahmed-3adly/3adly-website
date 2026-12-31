import localFont from "next/font/local";

export const generalSans = localFont({
  src: "../../assets/fonts/general-sans.woff2",
  weight: "200 700",
  variable: "--font-general",
  display: "swap",
});

/** Only small labels on the project pages use it, so it waits. */
export const geistMono = localFont({
  src: "../../assets/fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-mono-stack",
  display: "swap",
  preload: false,
});
