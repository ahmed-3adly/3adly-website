import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // The project was published as "techfuz" first, and that link was shared.
  redirects: async () => [{ source: "/work/techfuz", destination: "/work/riseup-summit", permanent: true }],
};

export default nextConfig;
