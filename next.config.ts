import type { NextConfig } from "next";
import path from "path";

// Bind the development & production server to port 4503 by default
process.env.PORT = "4503";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Configure Turbopack root directory explicitly to eliminate workspace warnings
  // Note: 'turbopack' config key must be at the root of next.config.ts for Next.js v15/v16
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
