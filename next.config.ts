import type { NextConfig } from "next";

// Static export: `npm run build` writes the whole site to /out,
// which Netlify serves as plain files (no server needed).
// When we move products to Sanity with live updates, drop `output: "export"`
// and deploy through Netlify's Next.js runtime instead.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
