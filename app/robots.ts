import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Buscadores y buscadores con IA: permitidos.
 * Entrenamiento de modelos: decisión separada del propietario (configurable abajo).
 * Previews de Vercel: bloqueados por completo.
 */
const ALLOW_AI_TRAINING = false;

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  const privatePaths = ["/admin", "/api/"];
  return {
    rules: [
      { userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "Claude-User", "DuckDuckBot", "Applebot"], allow: "/", disallow: privatePaths },
      { userAgent: ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "meta-externalagent"], ...(ALLOW_AI_TRAINING ? { allow: "/" } : { disallow: "/" }) },
      { userAgent: "*", allow: "/", disallow: privatePaths },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
