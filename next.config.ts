import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/packages", destination: "/", permanent: true }];
  },
};

export default nextConfig;
