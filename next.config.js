const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      // Signed-out visitors see the landing page at "/" without the URL changing.
      beforeFiles: [
        { source: "/", missing: [{ type: "cookie", key: "stockroom_session" }], destination: "/landing/index.html" },
      ],
    };
  },
  webpack: (config) => {
    config.resolve.alias["@"] = path.resolve(__dirname, "src");
    return config;
  },
};

module.exports = nextConfig;
