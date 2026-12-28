import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  // Send the small shared styles with the document so first-time buyers on
  // slow mobile connections do not wait for three render-blocking requests.
  experimental: { inlineCss: true },
  async redirects() {
    return [
      {
        source: "/factory/jozing-warehouse",
        destination: "/supplier-profile/",
        permanent: true,
      },
      {
        source: "/factory/jozing-facility-exterior",
        destination: "/supplier-profile/",
        permanent: true,
      },
      {
        source: "/factory/jozing-container-dispatch",
        destination: "/supplier-profile/",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/es/:path*",
        headers: [{ key: "Content-Language", value: "es" }],
      },
      {
        source: "/fr/:path*",
        headers: [{ key: "Content-Language", value: "fr" }],
      },
      {
        source: "/pt/:path*",
        headers: [{ key: "Content-Language", value: "pt" }],
      },
      {
        source: "/ar/:path*",
        headers: [{ key: "Content-Language", value: "ar" }],
      },
      {
        source: "/vi/:path*",
        headers: [{ key: "Content-Language", value: "vi" }],
      },
      {
        source: "/id/:path*",
        headers: [{ key: "Content-Language", value: "id" }],
      },
      {
        source: "/th/:path*",
        headers: [{ key: "Content-Language", value: "th" }],
      },
      {
        source: "/de/:path*",
        headers: [{ key: "Content-Language", value: "de" }],
      },
      {
        source: "/ru/:path*",
        headers: [{ key: "Content-Language", value: "ru" }],
      },
      {
        source: "/ja/:path*",
        headers: [{ key: "Content-Language", value: "ja" }],
      },
      {
        source: "/ko/:path*",
        headers: [{ key: "Content-Language", value: "ko" }],
      },
    ];
  },
};

export default nextConfig;
