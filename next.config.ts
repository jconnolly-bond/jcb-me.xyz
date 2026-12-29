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
  redirects: () => [
    {
      source: "/github",
      destination: "https://github.com/jconnolly-bond",
      permanent: false,
    },
    {
      source: "/linkedin",
      destination: "https://www.linkedin.com/in/jacobcb/",
      permanent: false,
    },
  ],
};

const withMDX = createMDX({
  // Allow both .md and .mdx files
  extension: /\.(md|mdx)$/,
});

export default withMDX(nextConfig);
