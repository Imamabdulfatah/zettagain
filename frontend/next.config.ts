import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

import type { NextConfig } from "next";

const apiBackend = process.env.API_BACKEND_URL ?? "http://localhost:8080";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Dev: same-origin /api → gateway (fewer CORS/preflight issues)
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiBackend}/api/:path*`,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/dashboard/admin",
        destination: "/admin",
        permanent: false,
      },
      {
        source: "/dashboard/admin/:path*",
        destination: "/admin/:path*",
        permanent: false,
      },
      {
        source: "/assets",
        destination: "/blog",
        permanent: false,
      },
      {
        source: "/assets/:path*",
        destination: "/blog",
        permanent: false,
      },
    ];
  },
};

// PWA webpack hooks conflict with Turbopack on Windows — wrap only for production builds
export default process.env.NODE_ENV === "production"
  ? withPWA(nextConfig)
  : nextConfig;
