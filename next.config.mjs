const WP_ORIGIN = process.env.WP_ORIGIN ?? "https://abcapital.ae";

export default {
  devIndicators: false,
  // Home page images are served from the WordPress origin (same setup as the rebuild preview).
  env: { NEXT_PUBLIC_ASSET_ORIGIN: WP_ORIGIN },
  async rewrites() {
    return [{ source: "/wp-content/uploads/:path*", destination: `${WP_ORIGIN}/wp-content/uploads/:path*` }];
  },
};
