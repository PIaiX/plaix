import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  agentRules: false,
  serverExternalPackages: ["nodemailer"],
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
  },
  async redirects() {
    const caseSlugs = ["dent", "yooapp", "myaso", "moonka", "techlight", "parfe", "rowe", "otk"];
    return [
      { source: "/portfolio", destination: "/cases", statusCode: 301 },
      ...caseSlugs.map((slug) => ({
        source: `/portfolio/${slug}`,
        destination: `/cases/${slug}`,
        statusCode: 301,
      })),
      { source: "/article", destination: "/blog", statusCode: 301 },
      { source: "/article/0", destination: "/blog/dating-apps-demand", statusCode: 301 },
      { source: "/article/1", destination: "/blog/from-foodtech-to-ecommerce", statusCode: 301 },
      { source: "/article/2", destination: "/blog/online-return", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
