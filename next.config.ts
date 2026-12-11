import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Keeps AGENTS.md hand-written and stops agent-run builds from halting on upgrade prompts.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
