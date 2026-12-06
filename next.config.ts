import type { NextConfig } from "next";

// Every page is pre-built at deploy time: no server code, no runtime.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
