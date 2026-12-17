const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

// English is served without a prefix (/about), Arabic under /ar (/ar/about).
// Pages live under /[lang], so unprefixed English URLs are rewritten internally.
const englishPaths = [
  ["/", "/en"],
  ["/about", "/en/about"],
  ["/contact", "/en/contact"],
  ["/service", "/en/service"],
  ["/service/:slug", "/en/service/:slug"],
  ["/privacy-policy", "/en/privacy-policy"],
  ["/terms-of-service", "/en/terms-of-service"],
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "gsap"],
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Browsers and crawlers request these well-known icon URLs by default.
        { source: "/favicon.ico", destination: "/brand/icon-512.png" },
        { source: "/apple-touch-icon.png", destination: "/brand/apple-icon.png" },
        { source: "/apple-touch-icon-precomposed.png", destination: "/brand/apple-icon.png" },
        ...englishPaths.map(([source, destination]) => ({ source, destination })),
      ],
    };
  },
  async redirects() {
    // /en/... is an internal route: send visitors (and crawlers) to the canonical unprefixed URL.
    return [
      { source: "/en", destination: "/", permanent: true },
      // The generated social image lives at /en/opengraph-image and must stay reachable.
      { source: "/en/:path((?!opengraph-image).*)", destination: "/:path", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/(brand|images)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

module.exports = withBundleAnalyzer(nextConfig);
