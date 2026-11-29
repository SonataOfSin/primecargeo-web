import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteSettings, updateSiteSettings, type SiteSettings } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ settings: getSiteSettings() });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const updated = updateSiteSettings(body);
    return NextResponse.json({ ok: true, settings: updated });
  } catch (err) {
    console.error("[api/admin/settings PATCH] error:", err);
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}
