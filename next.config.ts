import type { NextConfig } from "next";

// Every page is pre-built at deploy time: no server code, no runtime.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Don't write AGENTS.md into the repo on every `next dev`; README.md and CONTEXT.md cover this.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
