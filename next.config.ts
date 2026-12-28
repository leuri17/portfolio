import type { NextConfig } from 'next';

// Pages are static, so inline scripts carry no nonce: script-src and style-src keep 'unsafe-inline'.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' https://formspree.io",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self'",
  "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://formspree.io",
].join('; ');

const securityHeaders = [
  // Next.js development needs eval, so the CSP ships with production builds only.
  ...(process.env.NODE_ENV === 'production' ? [{ key: 'Content-Security-Policy', value: contentSecurityPolicy }] : []),
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  poweredByHeader: false,
  // Keeps AGENTS.md hand-written and stops agent-run builds from halting on upgrade prompts.
  agentRules: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // The covers ask for 90: at the default 75 the serif hairlines and the cobalt stack line
    // break up, and 90 costs about 3 KB on the largest cover.
    qualities: [75, 90],
  },
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
