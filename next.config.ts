import type { NextConfig } from "next";

const exporting = process.env.STATIC_EXPORT === "true";
const basePath = exporting ? process.env.PAGES_BASE_PATH || "" : "";

const config: NextConfig = {
  devIndicators: false,
  ...(exporting && { output: "export", trailingSlash: true, basePath }),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
