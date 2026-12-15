import { BLOG_ARTICLES, BLOG_INDEX_META } from "@/lib/blog-content";
import { SITE_CONFIG } from "@/lib/config";
import type { Locale } from "@/lib/i18n";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildRssXml(locale: Locale, selfPath: string): string {
  const base = SITE_CONFIG.siteUrl;
  const meta = BLOG_INDEX_META[locale];
  const langTag = locale === "ka" ? "ka-GE" : locale === "ru" ? "ru-GE" : "en-US";
  const latestDate =
    BLOG_ARTICLES[0]?.dateModified || new Date("2026-12-15T00:00:00Z").toISOString();

  const itemsXml = BLOG_ARTICLES.map((article) => {
    const copy = article.content[locale];
    const url = `${base}/${locale}/blog/${article.slug}`;
    const pubDate = new Date(article.datePublished).toUTCString();
    const categories = [copy.category, ...copy.keywords]
      .filter(Boolean)
      .map((cat) => `      <category>${escapeXml(cat)}</category>`)
      .join("\n");

    return `    <item>
      <title>${escapeXml(copy.headline)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <description>${escapeXml(copy.metaDescription)}</description>
${categories}
    </item>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(meta.metaTitle)}</title>
    <link>${escapeXml(`${base}/${locale}/blog`)}</link>
    <description>${escapeXml(meta.metaDescription)}</description>
    <language>${langTag}</language>
    <lastBuildDate>${escapeXml(new Date(latestDate).toUTCString())}</lastBuildDate>
    <atom:link href="${escapeXml(`${base}${selfPath}`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}
