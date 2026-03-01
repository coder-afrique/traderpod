import withPWA from "next-pwa";

const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      { source: "/auth/:path*", destination: "http://127.0.0.1:8787/auth/:path*" },
      { source: "/accounts/:path*", destination: "http://127.0.0.1:8787/accounts/:path*" },
      { source: "/dashboard/:path*", destination: "http://127.0.0.1:8787/dashboard/:path*" },
      { source: "/alerts/:path*", destination: "http://127.0.0.1:8787/alerts/:path*" },
      { source: "/ruleset/:path*", destination: "http://127.0.0.1:8787/ruleset/:path*" },
      { source: "/ruleset", destination: "http://127.0.0.1:8787/ruleset" },
      { source: "/notifications/:path*", destination: "http://127.0.0.1:8787/notifications/:path*" },
      { source: "/profile/:path*", destination: "http://127.0.0.1:8787/profile/:path*" },
      { source: "/scenarios/:path*", destination: "http://127.0.0.1:8787/scenarios/:path*" },
      { source: "/admin/:path*", destination: "http://127.0.0.1:8787/admin/:path*" }
    ];
  }
};

export default withPWA({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true
})(nextConfig);
