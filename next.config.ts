import type { NextConfig } from "next";
import path from "path";

// Faro (analítica propia): reescritura de primera parte hacia la ingesta. Solo existe si
// FARO_UPSTREAM está definida (desarrollo/previsualización). FARO_PROXY_SECRET va en la ruta
// del destino, en el servidor de Vercel: nunca llega al navegador.
const FARO_UPSTREAM = process.env.FARO_UPSTREAM?.replace(/\/$/, "");
const FARO_PROXY_SECRET = process.env.FARO_PROXY_SECRET;

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async rewrites() {
    if (!FARO_UPSTREAM) return [];
    return [
      { source: "/_u/m.js", destination: `${FARO_UPSTREAM}/m.js` },
      {
        source: "/_u/m",
        destination: FARO_PROXY_SECRET ? `${FARO_UPSTREAM}/${FARO_PROXY_SECRET}/m` : `${FARO_UPSTREAM}/m`,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/privacy",
        destination: "/legal/privacidad",
        permanent: true,
      },
      {
        source: "/cookies",
        destination: "/legal/cookies",
        permanent: true,
      },
      {
        source: "/planificador-herencias",
        destination: "/soluciones/planificacion-sucesoria",
        permanent: true,
      },
      {
        source: "/registro",
        destination: "/demo",
        permanent: true,
      },
      {
        source: "/ca/registre",
        destination: "/ca/demo",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/:path*.mp4",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
