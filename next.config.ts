// Load the Node 25+ Web Storage shim first. Next loads this config before
// any app code, so importing here is early enough — and unlike the previous
// NODE_OPTIONS='--require …' approach, this works on Windows.
import "./node-compat.cjs";

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Turbopack config: removed unsupported `root` key to match Next.js
  // configuration schema. If you need to customize Turbopack, follow
  // Next.js docs and use supported keys here.
};

export default nextConfig;
