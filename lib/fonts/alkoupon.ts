import localFont from "next/font/local";

export const baloo = localFont({
  src: "../../assets/fonts/baloo-bhaijaan.woff2",
  weight: "400 800",
  variable: "--font-baloo",
  display: "swap",
  preload: false,
});

export const lalezar = localFont({
  src: "../../assets/fonts/lalezar.woff2",
  weight: "400",
  variable: "--font-lalezar",
  display: "swap",
  preload: false,
});
