import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    // Os caminhos de catalogo em PT e ES passaram de "produtos" para "servicos".
    return [
      { source: "/pt/produtos", destination: "/pt/servicos", permanent: true },
      { source: "/pt/produtos/:slug", destination: "/pt/servicos/:slug", permanent: true },
      { source: "/es/productos", destination: "/es/servicios", permanent: true },
      { source: "/es/productos/:slug", destination: "/es/servicios/:slug", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
