import localFont from "next/font/local";

export const poppins = localFont({
  src: [
    { path: "../../assets/fonts/poppins-400.woff2", weight: "400" },
    { path: "../../assets/fonts/poppins-500.woff2", weight: "500" },
    { path: "../../assets/fonts/poppins-600.woff2", weight: "600" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
