import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rjvxgicjunyiakgtioxx.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  // Cloudflare Pages / next-on-pages
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
