import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/project.html", destination: "/project", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/wazuh.html", destination: "/project/wazuh", permanent: true },
      { source: "/casaos.html", destination: "/project/casaos", permanent: true },
      { source: "/nextcloud-docker.html", destination: "/project/nextcloud-docker", permanent: true },
      { source: "/owncloud.html", destination: "/project/owncloud", permanent: true },
      { source: "/mikrotik-captive-portal.html", destination: "/project/mikrotik-captive-portal", permanent: true },
      { source: "/self-hosted-blog.html", destination: "/project/self-hosted-blog", permanent: true },
      {
        source: "/wazuh-suricata-integtration.html",
        destination: "/project/wazuh-suricata-integration",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
