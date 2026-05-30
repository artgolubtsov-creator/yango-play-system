import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const monorepoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

const nextConfig: NextConfig = {
  // Self-contained server bundle — copies only the deps actually used,
  // so we can rsync .next/standalone + .next/static + public/ to the
  // droplet and skip pnpm install there. Mirrors the Yasmina deploy.
  output: "standalone",
  outputFileTracingRoot: monorepoRoot,
  turbopack: { root: monorepoRoot },
};

export default nextConfig;
