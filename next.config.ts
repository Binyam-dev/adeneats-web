import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // One host only: www duplicated every page.
        source: "/:path*",
        has: [{ type: "host", value: "www.adeneats.com" }],
        destination: "https://adeneats.com/:path*",
        permanent: true,
      },
      {
        source: "/order/:path*",
        destination: "/#waitlist",
        permanent: false,
      },
    ];
  },
  // Pin explicitly — an unrelated lockfile at ~/package-lock.json would
  // otherwise make Next.js guess the workspace root incorrectly.
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        // cook.photo_url will eventually point at Supabase Storage —
        // next/image throws for any remote host not allow-listed here.
        hostname: new URL(
          process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co",
        ).hostname,
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
