import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteFleetVehicle,
  getFleetById,
  getMissingForShowroom,
  updateFleetVehicle,
  type FleetVehicle,
} from "@/lib/db";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isFinite(numId)) {
    return NextResponse.json({ error: "Invalid vehicle id" }, { status: 400 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const patch: Partial<Omit<FleetVehicle, "id" | "created_at">> = {
    ...(body.name !== undefined ? { name: String(body.name).trim() } : {}),
    ...(body.year !== undefined ? { year: Number(body.year) } : {}),
    ...(body.category_en !== undefined ? { category_en: String(body.category_en).trim() } : {}),
    ...(body.category_ru !== undefined ? { category_ru: String(body.category_ru).trim() } : {}),
    ...(body.category_ka !== undefined ? { category_ka: String(body.category_ka).trim() } : {}),
    ...(body.passengers !== undefined ? { passengers: Number(body.passengers) } : {}),
    ...(body.luggage !== undefined ? { luggage: Number(body.luggage) } : {}),
    ...(body.airport_gel !== undefined ? { airport_gel: Number(body.airport_gel) } : {}),
    ...(body.hourly_gel !== undefined ? { hourly_gel: Number(body.hourly_gel) } : {}),
    ...(body.day_gel !== undefined ? { day_gel: Number(body.day_gel) } : {}),
    ...(body.extra_hour_gel !== undefined ? { extra_hour_gel: Number(body.extra_hour_gel) } : {}),
    ...(body.image_url !== undefined ? { image_url: String(body.image_url).trim() } : {}),
    ...(body.description_en !== undefined ? { description_en: String(body.description_en).trim() } : {}),
    ...(body.description_ru !== undefined ? { description_ru: String(body.description_ru).trim() } : {}),
    ...(body.description_ka !== undefined ? { description_ka: String(body.description_ka).trim() } : {}),
    ...(body.is_active !== undefined ? { is_active: Boolean(body.is_active) } : {}),
    ...(body.sort_order !== undefined ? { sort_order: Number(body.sort_order) } : {}),
  };

  const existing = getFleetById(numId);
  if (!existing) {
    return NextResponse.json({ error: "Vehicle not found" }, { status: 404 });
  }

  // Only block the switch from hidden to visible, so vehicles already on the site stay editable.
  if (patch.is_active && !existing.is_active) {
    const missing = getMissingForShowroom({ ...existing, ...patch });
    if (missing.length > 0) {
      return NextResponse.json(
        { error: `${existing.name} cannot be shown yet. Missing: ${missing.join(", ")}.` },
        { status: 400 },
      );
    }
  }

  const updated = updateFleetVehicle(numId, patch);

  if (!updated) {
    return NextResponse.json({ error: "Vehicle not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, vehicle: updated });
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isFinite(numId)) {
    return NextResponse.json({ error: "Invalid vehicle id" }, { status: 400 });
  }

  const deleted = deleteFleetVehicle(numId);
  if (!deleted) {
    return NextResponse.json({ error: "Vehicle not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
