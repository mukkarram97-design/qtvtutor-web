import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "www.qtvtutor.com" }] },
};
export default nextConfig;
