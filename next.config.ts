import type { NextConfig } from "next";
import { APPLY_URL } from "./lib/constants";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        // The old inquiry page; the apply portal replaces it.
        source: "/get-started",
        destination: APPLY_URL,
        permanent: false,
      },
      {
        source: "/disclosures",
        destination: "/licensing",
        permanent: true,
      },
      {
        source: "/why-homeloanagents",
        destination: "/pricing#why",
        permanent: true,
      },
      {
        source: "/programs/conventional-purchase",
        destination: "/loans/conventional",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;