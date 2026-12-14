import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Crawlers de busca e de IA liberados: apenas API, admin e area do cliente ficam fora.
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/pt/admin", "/en/admin", "/es/admin", "/pt/area-do-cliente", "/en/client-area", "/es/area-del-cliente"];
  const agents = ["*", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "anthropic-ai", "Claude-User", "Google-Extended", "PerplexityBot", "Perplexity-User", "Applebot-Extended", "CCBot", "Bingbot", "Googlebot"];
  return {
    rules: agents.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
