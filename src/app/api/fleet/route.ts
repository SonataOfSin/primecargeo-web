import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createFleetVehicle, listFleet } from "@/lib/db";

function slugify(name: string, year: number): string {
  const base = `${name}-${year}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${base}-${Date.now().toString(36).slice(-4)}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeAll = searchParams.get("all") === "1";
  if (includeAll) {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ vehicles: listFleet(true) });
  }
  return NextResponse.json({ vehicles: listFleet(false) });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = String(body.name || "").trim();
    const year = Number(body.year || 2026);

    if (name.length < 2) {
      return NextResponse.json({ error: "Vehicle name is required" }, { status: 400 });
    }

    const categoryEn = String(body.category_en || "Executive").trim();
    const categoryRu = String(body.category_ru || categoryEn).trim();
    const categoryKa = String(body.category_ka || categoryEn).trim();

    const descEn = String(body.description_en || "").trim();
    const descRu = String(body.description_ru || descEn).trim();
    const descKa = String(body.description_ka || descEn).trim();

    const toHighlights = (v: unknown, fallback: string[]): string[] => {
      if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean).slice(0, 5);
      if (typeof v === "string") {
        return v
          .split(/\n|,/)
          .map((x) => x.trim())
          .filter(Boolean)
          .slice(0, 5);
      }
      return fallback;
    };

    const hlEn = toHighlights(body.highlights_en, []);
    const hlRu = toHighlights(body.highlights_ru, hlEn);
    const hlKa = toHighlights(body.highlights_ka, hlEn);

    const vehicle = createFleetVehicle({
      slug: slugify(name, year),
      name,
      year,
      category_en: categoryEn,
      category_ru: categoryRu,
      category_ka: categoryKa,
      passengers: Math.max(1, Number(body.passengers || 3)),
      luggage: Math.max(0, Number(body.luggage || 3)),
      airport_gel: Math.max(0, Number(body.airport_gel || 500)),
      hourly_gel: Math.max(0, Number(body.hourly_gel || 200)),
      day_gel: Math.max(0, Number(body.day_gel || 1500)),
      extra_hour_gel: Math.max(0, Number(body.extra_hour_gel || 150)),
      image_url: String(body.image_url || "/images/fleet-sclass.jpg").trim(),
      description_en: descEn || `${year} ${name} with private chauffeur in Georgia.`,
      description_ru: descRu || `${name} ${year} с личным водителем в Грузии.`,
      description_ka: descKa || `${year} ${name} პერსონალური მძღოლით საქართველოში.`,
      highlights_en: hlEn,
      highlights_ru: hlRu,
      highlights_ka: hlKa,
      is_active: body.is_active !== false,
      sort_order: Number(body.sort_order || 10),
    });

    return NextResponse.json({ ok: true, vehicle }, { status: 201 });
  } catch (err) {
    console.error("[api/fleet POST] error:", err);
    return NextResponse.json({ error: "Failed to create vehicle" }, { status: 500 });
  }
}
