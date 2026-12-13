import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
      {
        source: "/site.webmanifest",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/blog/biaya-deteksi-pipa-bocor-bandung-harga-saluran-mampet",
        destination: "/blog/biaya-jasa-saluran-mampet-bandung",
        permanent: true,
      },
      {
        source: "/blog/jasa-saluran-mampet-bandung",
        destination: "/layanan/saluran-mampet-bandung",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/sitemaps.xml",
        destination: "/sitemap.xml",
      },
      {
        source: "/sitemap_index.xml",
        destination: "/sitemap.xml",
      },
    ];
  },
};

export default nextConfig;
