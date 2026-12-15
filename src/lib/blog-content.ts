import fs from "node:fs";
import path from "node:path";
import { LOCALES, type Locale } from "./i18n";
import { getRouteGuide } from "./routes-content";

export interface BlogTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogRelatedLink {
  href: string; // path after /{locale}, e.g. "/routes/tbilisi-airport-transfer"
  label: string;
}

export interface BlogArticleLocalized {
  metaTitle: string;
  metaDescription: string;
  imageAlt: string;
  category: string;
  readingTime: string;
  headline: string;
  answerFirst: string;
  keywords: string[];
  table?: BlogTable;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faqs: Array<{ q: string; a: string }>;
  sources?: string[];
  pillarLinks: BlogRelatedLink[];
  ctaLabel: string;
  ctaHref: string;
}

export interface BlogArticle {
  slug: string;
  image: string;
  datePublished: string;
  dateModified: string;
  content: Record<Locale, BlogArticleLocalized>;
}

export const BLOG_INDEX_META: Record<
  Locale,
  {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lede: string;
    readArticleLabel: string;
  }
> = {
  en: {
    metaTitle: "Georgia Chauffeur & Travel Guides Blog | PrimeCarGeo",
    metaDescription:
      "Practical guides on Tbilisi Airport (TBS) transfers, winter driving laws to Gudauri, Kakheti wine routes, and official Georgia travel statistics.",
    heading: "Georgia Ground Transport & Route Guides",
    lede: "Operational guides on Tbilisi Airport pickups, winter road regulations on Cross Pass, Kakheti wine day timing, and sourced Georgian tourism data.",
    readArticleLabel: "Read full guide",
  },
  ru: {
    metaTitle: "Блог и гиды по поездкам по всей Грузии | PrimeCarGeo",
    metaDescription:
      "Практические разборы: сравнение сервиса с водителем и такси, зимние законы на Крестовом перевале, винные маршруты Кахетии и статистика TBS.",
    heading: "Практические гиды по дорогам и трансферам Грузии",
    lede: "Разборы поездок из аэропорта Тбилиси, зимние правила на Крестовом перевале, планирование винного дня в Кахетии и официальная статистика туризма.",
    readArticleLabel: "Читать материал",
  },
  ka: {
    metaTitle: "საქართველოს მგზავრობის გზამკვლევი და ბლოგი | PrimeCarGeo",
    metaDescription:
      "პრაქტიკული გზამკვლევები თბილისის აეროპორტის (TBS) ტრანსფერებზე, გუდაურის ზამთრის რეგულაციებზე, კახეთის მარშრუტებსა და ტურიზმის სტატისტიკაზე.",
    heading: "საქართველოს გზებისა და მგზავრობის პრაქტიკული გზამკვლევი",
    lede: "დეტალური ინფორმაცია TBS აეროპორტის ტრანსფერებზე, ჯვრის უღელტეხილის ზამთრის რეგულაციებზე, კახეთის ღვინის ტურებსა და ოფიციალურ სტატისტიკაზე.",
    readArticleLabel: "სტატიის წაკითხვა",
  },
};

function parseScalar(raw: string): unknown {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("[") && trimmed.endsWith("]")) ||
    (trimmed.startsWith("{") && trimmed.endsWith("}"))
  ) {
    try {
      return JSON.parse(trimmed);
    } catch {
      // fall through
    }
  }
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  return trimmed;
}

/**
 * Lightweight, dependency-free YAML/JSON frontmatter parser supporting scalars,
 * inline JSON arrays/objects, YAML string lists (`- "item"`), and YAML object lists (`- q: ...\n  a: ...`).
 */
function parseMdxFile(rawContent: string): {
  frontmatter: Record<string, unknown>;
  body: string;
} {
  const normalized = rawContent.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { frontmatter: {}, body: normalized };
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { frontmatter: {}, body: normalized };
  }

  const fmText = normalized.slice(4, endIdx).trim();
  const body = normalized.slice(endIdx + 5).trim();

  if (fmText.startsWith("{")) {
    try {
      return { frontmatter: JSON.parse(fmText) as Record<string, unknown>, body };
    } catch {
      // fall through to YAML line parser
    }
  }

  const frontmatter: Record<string, unknown> = {};
  const lines = fmText.split("\n");
  let currentKey: string | null = null;
  let currentList: unknown[] | null = null;
  let currentObj: Record<string, unknown> | null = null;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;

    // Top-level key: `key: value` or `key:`
    const topMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (topMatch) {
      currentObj = null;
      const [, key, rest] = topMatch;
      if (rest.trim() === "") {
        currentKey = key;
        currentList = [];
        frontmatter[key] = currentList;
      } else {
        currentKey = null;
        currentList = null;
        frontmatter[key] = parseScalar(rest);
      }
      continue;
    }

    // List item under currentKey: `  - ...`
    if (currentKey && currentList) {
      const listMatch = line.match(/^\s+-\s+(.*)$/);
      if (listMatch) {
        const itemText = listMatch[1].trim();
        const kvMatch = itemText.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
        if (kvMatch) {
          currentObj = { [kvMatch[1]]: parseScalar(kvMatch[2]) };
          currentList.push(currentObj);
        } else {
          currentObj = null;
          currentList.push(parseScalar(itemText));
        }
        continue;
      }

      // Continuation field on an object list item: `    a: "..."`
      if (currentObj) {
        const propMatch = line.match(/^\s+([A-Za-z0-9_]+):\s*(.*)$/);
        if (propMatch) {
          currentObj[propMatch[1]] = parseScalar(propMatch[2]);
        }
      }
    }
  }

  return { frontmatter, body };
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

function parseMarkdownSections(
  body: string,
  locale: Locale,
): {
  sections: Array<{ heading: string; paragraphs: string[] }>;
  inlineTable?: BlogTable;
} {
  const lines = body.split("\n");
  const sections: Array<{ heading: string; paragraphs: string[] }> = [];
  let inlineTable: BlogTable | undefined;

  let currentHeading =
    locale === "ru" ? "Обзор маршрута" : locale === "ka" ? "მიმოხილვა" : "Overview";
  let currentParagraphs: string[] = [];
  let buffer: string[] = [];
  let tableBuffer: string[] = [];

  const flushParagraph = () => {
    if (buffer.length > 0) {
      const joined = stripInlineMarkdown(buffer.join(" "));
      if (joined) currentParagraphs.push(joined);
      buffer = [];
    }
  };

  const flushTable = () => {
    if (tableBuffer.length >= 3 && !inlineTable) {
      const parseRow = (r: string) =>
        r
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => stripInlineMarkdown(c));
      const headers = parseRow(tableBuffer[0]);
      const rows = tableBuffer
        .slice(2)
        .filter((r) => !/^[\s|:-]+$/.test(r))
        .map(parseRow);
      if (headers.length > 0 && rows.length > 0) {
        inlineTable = {
          caption: currentHeading,
          headers,
          rows,
        };
      }
    }
    tableBuffer = [];
  };

  const flushSection = () => {
    flushParagraph();
    flushTable();
    if (currentParagraphs.length > 0) {
      sections.push({ heading: currentHeading, paragraphs: currentParagraphs });
      currentParagraphs = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      flushSection();
      currentHeading = stripInlineMarkdown(h2Match[1]);
      continue;
    }

    if (line.startsWith("|") && line.endsWith("|")) {
      flushParagraph();
      tableBuffer.push(line);
      continue;
    }

    if (tableBuffer.length > 0) {
      flushTable();
    }

    if (!line) {
      flushParagraph();
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      flushParagraph();
      currentParagraphs.push(stripInlineMarkdown(line.slice(2)));
      continue;
    }

    buffer.push(line);
  }

  flushSection();
  return { sections, inlineTable };
}

function estimateReadingTime(body: string, locale: Locale): string {
  const words = body.split(/\s+/).filter(Boolean).length;
  const mins = Math.max(3, Math.round(words / 180));
  if (locale === "ru") return `${mins} мин чтения`;
  if (locale === "ka") return `${mins} წთ წაკითხვა`;
  return `${mins} min read`;
}

function normalizeRelatedRoutes(raw: unknown, locale: Locale): BlogRelatedLink[] {
  if (!Array.isArray(raw)) return [];
  const results: BlogRelatedLink[] = [];

  for (const entry of raw) {
    if (typeof entry === "string" && entry.trim()) {
      const clean = entry.trim().replace(/^\/(en|ru|ka)(?=\/)/, "");
      const href = clean.startsWith("/") ? clean : `/routes/${clean}`;
      const routeSlug = href.startsWith("/routes/") ? href.slice("/routes/".length) : "";
      const routeGuide = routeSlug ? getRouteGuide(routeSlug) : undefined;
      results.push({
        href,
        label: routeGuide ? routeGuide.content[locale].title : href,
      });
    } else if (entry && typeof entry === "object") {
      const obj = entry as Record<string, unknown>;
      const rawHref = String(obj.href ?? obj.slug ?? "").trim();
      if (!rawHref) continue;
      const cleanHref = rawHref.replace(/^\/(en|ru|ka)(?=\/)/, "");
      const href = cleanHref.startsWith("/") ? cleanHref : `/routes/${cleanHref}`;
      const routeSlug = href.startsWith("/routes/") ? href.slice("/routes/".length) : "";
      const routeGuide = routeSlug ? getRouteGuide(routeSlug) : undefined;
      const label = String(
        obj.label ?? (routeGuide ? routeGuide.content[locale].title : href),
      ).trim();
      results.push({ href, label });
    }
  }

  return results;
}

function normalizeFaqs(raw: unknown): Array<{ q: string; a: string }> {
  if (!Array.isArray(raw)) return [];
  const faqs: Array<{ q: string; a: string }> = [];
  for (const item of raw) {
    if (item && typeof item === "object") {
      const obj = item as Record<string, unknown>;
      const q = String(obj.q ?? obj.question ?? "").trim();
      const a = String(obj.a ?? obj.answer ?? "").trim();
      if (q && a) faqs.push({ q, a });
    }
  }
  return faqs;
}

function loadAllBlogArticles(): BlogArticle[] {
  const blogRoot = path.join(process.cwd(), "content", "blog");
  if (!fs.existsSync(blogRoot)) return [];

  const slugSet = new Set<string>();
  for (const locale of LOCALES) {
    const dir = path.join(blogRoot, locale);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (file.endsWith(".mdx") || file.endsWith(".md")) {
        slugSet.add(file.replace(/\.(mdx|md)$/, ""));
      }
    }
  }

  const articles: BlogArticle[] = [];

  for (const slug of slugSet) {
    const parsedByLocale: Partial<
      Record<
        Locale,
        {
          localized: BlogArticleLocalized;
          image: string;
          datePublished: string;
          dateModified: string;
        }
      >
    > = {};

    for (const locale of LOCALES) {
      const mdxPath = path.join(blogRoot, locale, `${slug}.mdx`);
      const mdPath = path.join(blogRoot, locale, `${slug}.md`);
      const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
      if (!filePath) continue;

      const raw = fs.readFileSync(filePath, "utf8");
      const { frontmatter: fm, body } = parseMdxFile(raw);
      const { sections, inlineTable } = parseMarkdownSections(body, locale);

      const title = String(fm.title ?? fm.metaTitle ?? slug).trim();
      const headline = String(fm.headline ?? title).trim();
      const description = String(fm.description ?? fm.metaDescription ?? "").trim();
      const datePublished = String(fm.date ?? fm.datePublished ?? "2026-12-07T00:00:00Z").trim();
      const dateModified = String(fm.dateModified ?? datePublished).trim();
      const image = String(fm.image ?? "/images/hero-vclass.jpg").trim();
      const imageAlt = String(fm.imageAlt ?? headline).trim();
      const defaultCategory =
        locale === "ru" ? "Гид по маршрутам" : locale === "ka" ? "მარშრუტის გზამკვლევი" : "Route Guide";
      const category = String(fm.category ?? defaultCategory).trim();
      const readingTime = String(
        fm.readingTime ?? estimateReadingTime(body, locale),
      ).trim();
      const answerFirst = String(fm.answerFirst ?? description).trim();
      const defaultCta =
        locale === "ru"
          ? "Забронировать трансфер"
          : locale === "ka"
            ? "ტრანსფერის დაჯავშნა"
            : "Check Fleet Availability";
      const ctaLabel = String(fm.ctaLabel ?? defaultCta).trim();
      const ctaHref = String(fm.ctaHref ?? "/#book").trim();

      const keywords = Array.isArray(fm.keywords)
        ? fm.keywords.map((k) => String(k).trim()).filter(Boolean)
        : typeof fm.keywords === "string"
          ? fm.keywords
              .split(",")
              .map((k) => k.trim())
              .filter(Boolean)
          : [];

      const sources = Array.isArray(fm.sources)
        ? fm.sources.map((s) => String(s).trim()).filter(Boolean)
        : undefined;

      let table: BlogTable | undefined = inlineTable;
      if (typeof fm.tableJson === "string" && fm.tableJson.trim()) {
        try {
          table = JSON.parse(fm.tableJson) as BlogTable;
        } catch {
          // keep inlineTable if tableJson fails
        }
      } else if (fm.table && typeof fm.table === "object") {
        table = fm.table as BlogTable;
      }

      const faqs = normalizeFaqs(fm.faq ?? fm.faqs);
      const related = normalizeRelatedRoutes(fm.relatedRoutes ?? fm.pillarLinks, locale);
      const pillarLinks =
        related.length > 0
          ? related
          : [
              {
                href: "/routes/tbilisi-airport-transfer",
                label:
                  locale === "ru"
                    ? "Трансфер из аэропорта Тбилиси (TBS)"
                    : locale === "ka"
                      ? "თბილისის აეროპორტის (TBS) ტრანსფერი"
                      : "Tbilisi Airport (TBS) Transfer",
              },
            ];

      parsedByLocale[locale] = {
        image,
        datePublished,
        dateModified,
        localized: {
          metaTitle: title,
          metaDescription: description,
          imageAlt,
          category,
          readingTime,
          headline,
          answerFirst,
          keywords,
          ...(table ? { table } : {}),
          sections,
          faqs,
          ...(sources && sources.length > 0 ? { sources } : {}),
          pillarLinks,
          ctaLabel,
          ctaHref,
        },
      };
    }

    const fallback = parsedByLocale.en ?? parsedByLocale.ru ?? parsedByLocale.ka;
    if (!fallback) continue;

    articles.push({
      slug,
      image: (parsedByLocale.en ?? fallback).image,
      datePublished: (parsedByLocale.en ?? fallback).datePublished,
      dateModified: (parsedByLocale.en ?? fallback).dateModified,
      content: {
        en: (parsedByLocale.en ?? fallback).localized,
        ru: (parsedByLocale.ru ?? fallback).localized,
        ka: (parsedByLocale.ka ?? fallback).localized,
      },
    });
  }

  return articles.sort((a, b) => {
    const timeDiff =
      new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime();
    return timeDiff !== 0 ? timeDiff : a.slug.localeCompare(b.slug);
  });
}

export const BLOG_ARTICLES: BlogArticle[] = loadAllBlogArticles();

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
