import type { NextConfig } from "next";

const ONE_DAY = 60 * 60 * 24;

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Default list minus 3840 (4K). 2560 still covers full-width images on
    // retina laptops/desktops; 3840 variants were ~2x the bytes of 2560.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2560],
    // Optimized images are keyed by source URL, so let browsers and the CDN
    // keep them for 31 days instead of the 4 hour default.
    minimumCacheTTL: 31 * ONE_DAY,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/v0/b/**",
      },
    ],
  },
  async headers() {
    // Files served straight from /public (non-hashed names). A week in the
    // browser, then a cheap background revalidation, so a replaced file
    // still shows up within a week.
    const publicAssetCache = {
      key: "Cache-Control",
      value: `public, max-age=${7 * ONE_DAY}, stale-while-revalidate=${30 * ONE_DAY}`,
    };
    return [
      {
        // Any image file under /public (excludes hashed /_next/ assets).
        source: "/:file((?!_next/).*\\.(?:png|jpe?g|JPE?G|PNG|svg|webp|gif|ico))",
        headers: [publicAssetCache],
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
};

export default nextConfig;
