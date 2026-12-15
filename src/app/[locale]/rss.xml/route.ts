import { NextResponse } from "next/server";
import { isValidLocale, LOCALES } from "@/lib/i18n";
import { buildRssXml } from "@/lib/rss";

export const revalidate = 3600;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const xml = buildRssXml(locale, `/${locale}/rss.xml`);
  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
