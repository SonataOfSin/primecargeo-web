import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteBooking,
  getSiteSettings,
  listBookings,
  listContactMessages,
  listCorporateEnquiries,
  listFleet,
  updateBookingStatus,
  updateContactStatus,
  updateCorporateStatus,
  type RequestStatus,
} from "@/lib/db";

const VALID_STATUSES: RequestStatus[] = ["new", "contacted", "confirmed", "completed", "cancelled"];

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    bookings: listBookings(),
    corporate: listCorporateEnquiries(),
    contacts: listContactMessages(),
    fleet: listFleet(true),
    settings: getSiteSettings(),
  });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { type?: string; id?: number; status?: RequestStatus };
  const status = body.status;
  const id = Number(body.id);
  if (!status || !VALID_STATUSES.includes(status) || !Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  let ok = false;
  if (body.type === "corporate") ok = updateCorporateStatus(id, status);
  else if (body.type === "contact") ok = updateContactStatus(id, status);
  else ok = updateBookingStatus(id, status);

  if (!ok) {
    return NextResponse.json({ error: "Record not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid booking id" }, { status: 400 });
  }

  const ok = deleteBooking(id);
  if (!ok) {
    return NextResponse.json({ error: "Booking not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
