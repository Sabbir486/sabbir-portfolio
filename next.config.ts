import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes a fully static site to `out/`.
 * - Vercel: deploys as-is (leave NEXT_PUBLIC_BASE_PATH unset).
 * - GitHub Pages (project site): set NEXT_PUBLIC_BASE_PATH="/<repo-name>" at build time
 *   (the included workflow in .github/workflows/deploy.yml does this automatically).
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  // Cache Components and Partial Prefetching are not supported with static exports.
  cacheComponents: false,
  partialPrefetching: false,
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
