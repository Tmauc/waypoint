/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: served as plain assets by Cloudflare Workers, no server needed.
  output: "export",
  transpilePackages: ["@waypoint/core", "@waypoint/react", "@waypoint/next", "@waypoint/builder"],
};

module.exports = nextConfig;
