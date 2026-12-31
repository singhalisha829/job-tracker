import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    const api = process.env.PORT_API ?? "http://localhost:4000";
    return [{ source: "/api/:path*", destination: `${api}/api/:path*`}]
  },
};

export default nextConfig;
