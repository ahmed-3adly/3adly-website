import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Both pages were public before, so old links still need a place to go.
  redirects: async () => [
    { source: "/work/techfuz", destination: "/work/riseup-summit", permanent: true },
    { source: "/work/auc-student-app", destination: "/#work", permanent: true },
  ],
};

export default nextConfig;
