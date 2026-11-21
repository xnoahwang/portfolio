import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

export default function config(phase: string): NextConfig {
  // A build without the public origin would ship localhost in canonical, Open Graph, and sitemap URLs.
  if (phase === PHASE_PRODUCTION_BUILD && !process.env.NEXT_PUBLIC_SITE_URL) {
    throw new Error("Set NEXT_PUBLIC_SITE_URL (see .env.example) before building.");
  }
  return {
    output: "export",
    images: { unoptimized: true },
  };
}
