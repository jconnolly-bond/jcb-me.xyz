import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Allow usual page extensions as well as markdown support
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: ["three"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  // Allow both .md and .mdx files
  extension: /\.(md|mdx)$/,
});

export default withMDX(nextConfig);
