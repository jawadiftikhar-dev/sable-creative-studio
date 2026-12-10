import type { NextConfig } from "next";

const isPagesExport = process.env.PAGES_EXPORT === "true";
const basePath = process.env.PAGES_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  ...(isPagesExport
    ? {
        output: "export" as const,
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
        images: {
          loader: "custom" as const,
          loaderFile: "./src/lib/pages-image-loader.ts",
        },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"] as ("image/avif" | "image/webp")[],
        },
      }),
  experimental: {
    optimizePackageImports: ["framer-motion"],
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
