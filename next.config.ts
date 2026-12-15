import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * Cache Components (PPR) is disabled for now: with it enabled, production
   * prerendering fails on the private dynamic route /dashboard/notes/[id]
   * ("runtime data in generateMetadata") even with static metadata, a
   * connection() marker, and a sample generateStaticParams entry. Classic
   * rendering keeps marketing pages static (SSG) and renders dashboard
   * routes per request, which matches this app: public content is static,
   * workspace data is per-user and client-fetched. Revisit before adopting
   * cacheComponents for the marketing routes.
   */
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
