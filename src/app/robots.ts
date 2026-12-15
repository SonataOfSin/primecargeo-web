import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/config";

const AI_AND_SEARCH_AGENTS = [
  "*",
  "Googlebot",
  "Bingbot",
  "Yandex",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "FacebookBot",
  "Amazonbot",
  "CCBot",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: AI_AND_SEARCH_AGENTS.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/admin", "/api/"],
    })),
    sitemap: `${SITE_CONFIG.siteUrl}/sitemap.xml`,
    host: new URL(SITE_CONFIG.siteUrl).host,
  };
}
