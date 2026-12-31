import localFont from "next/font/local";

export const barlow = localFont({
  src: [
    { path: "../../assets/fonts/barlow-400.woff2", weight: "400" },
    { path: "../../assets/fonts/barlow-500.woff2", weight: "500" },
    { path: "../../assets/fonts/barlow-600.woff2", weight: "600" },
  ],
  variable: "--font-barlow",
  display: "swap",
});
