import type { APIRoute } from "astro";
import { SITE } from "../config";

// Enquanto SITE.noAr for false, pede para não indexar.
export const GET: APIRoute = () => {
  const corpo = SITE.noAr
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(corpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
