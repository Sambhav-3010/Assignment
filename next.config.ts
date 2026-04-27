import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "gandhinagaruniversity.online",
      },
    ],
  },
};

export default nextConfig;
