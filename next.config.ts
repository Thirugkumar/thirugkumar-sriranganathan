import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        // Only run Tailwind on our own CSS. Without this it also processes
        // Next's internal next/font CSS and breaks the font URLs in dev.
        condition: { all: [{ not: "foreign" }, { path: /^src\// }] },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
