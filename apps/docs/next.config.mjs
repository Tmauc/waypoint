import nextra from "nextra";

const withNextra = nextra({
  search: { codeblocks: true },
});

export default withNextra({
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  // Static export: served as plain assets by Cloudflare Workers (redirects live in public/_redirects).
  output: "export",
  images: { unoptimized: true },
});
