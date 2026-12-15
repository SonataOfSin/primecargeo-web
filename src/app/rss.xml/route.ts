import { NextResponse } from "next/server";
import { buildRssXml } from "@/lib/rss";

export const revalidate = 3600;

export async function GET() {
  const xml = buildRssXml("en", "/rss.xml");
  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
