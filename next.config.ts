import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Smaller files for browsers that support AVIF, WebP otherwise.
    formats: ["image/avif", "image/webp"],
    // Optimized photos are kept 31 days in the browser and on Vercel's CDN instead of 4 hours.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    // Files in /public (photos, logos) are re-downloaded on every visit by default; let browsers keep them for a week
    // and refresh them in the background after that. A replaced photo should get a new file name to show at once.
    const cache = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }];
    return [
      { source: "/images/:path*", headers: cache },
      { source: "/brand/:path*", headers: cache },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
