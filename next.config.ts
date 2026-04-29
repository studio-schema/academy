import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const withMDX = createMDX({
  extension: /\.mdx?$/,
  // NOTE: Turbopack's MDX loader requires serializable options.
  // Plugins go via string IDs; remark-gfm is included as a string ref so
  // Turbopack can resolve it without bundling a function reference.
  options: {
    remarkPlugins: [["remark-gfm"]],
    rehypePlugins: [],
  },
});

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "js", "jsx", "mdx"],
};

export default withMDX(nextConfig);
