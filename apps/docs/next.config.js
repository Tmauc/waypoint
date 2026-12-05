const withNextra = require("nextra")({
  theme: "nextra-theme-docs",
  themeConfig: "./theme.config.tsx",
});

module.exports = withNextra({
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  // Static export: served as plain assets by Cloudflare Workers (redirects live in public/_redirects).
  output: "export",
  images: { unoptimized: true },
});
