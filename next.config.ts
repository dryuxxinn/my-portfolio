import type { NextConfig } from "next";

const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https://*.supabase.co https://www.svgrepo.com https://cdn.jsdelivr.net https://img.icons8.com https://www.virtualbox.org",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  output: process.env.DOCKER_BUILD === "true" ? "standalone" : undefined,
  outputFileTracingRoot: process.cwd(),
  compress: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: cspHeader },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/project.html", destination: "/project", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/wazuh.html", destination: "/project/wazuh", permanent: true },
      { source: "/casaos.html", destination: "/project/casaos", permanent: true },
      {
        source: "/nextcloud-docker.html",
        destination: "/project/nextcloud-docker",
        permanent: true,
      },
      {
        source: "/owncloud.html",
        destination: "/project/owncloud",
        permanent: true,
      },
      {
        source: "/mikrotik-captive-portal.html",
        destination: "/project/mikrotik-captive-portal",
        permanent: true,
      },
      {
        source: "/self-hosted-blog.html",
        destination: "/project/self-hosted-blog",
        permanent: true,
      },
      {
        source: "/wazuh-suricata-integtration.html",
        destination: "/project/wazuh-suricata-integration",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
