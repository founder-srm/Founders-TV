import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Animate route changes with React's <ViewTransition> (crossfades and
    // thumbnail-to-player morphs). Browsers without support navigate as before.
    viewTransition: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
