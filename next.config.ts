import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  // Ensure the raw email templates in /emails are bundled into the serverless
  // functions that read them with fs (preview + send routes).
  outputFileTracingIncludes: {
    "/api/dashboard/preview": ["./emails/**/*"],
    "/api/dashboard/send": ["./emails/**/*"],
  },
};

export default nextConfig;
