import { NextResponse } from "next/server";
import { createContactMessage } from "@/lib/db";
import { renderBrandedEmailHtml, sendNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const journey = String(body.journey || "").trim();

    if (fullName.length < 2) {
      return NextResponse.json({ error: "Full name is required" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }
    if (journey.length < 3) {
      return NextResponse.json({ error: "Journey details are required" }, { status: 400 });
    }

    const record = createContactMessage({
      full_name: fullName.slice(0, 100),
      email: email.slice(0, 140),
      phone: phone.slice(0, 40),
      journey: journey.slice(0, 2000),
      locale: String(body.locale || "en"),
    });

    const rows = [
      { label: "Message", value: `#${record.id}` },
      { label: "Name", value: record.full_name },
      { label: "Email", value: record.email },
      { label: "Phone", value: record.phone || "-" },
      { label: "Journey", value: record.journey },
    ];

    await sendNotificationEmail({
      subject: `[PrimeCarGeo] Concierge Message #${record.id}: ${record.full_name}`,
      text: rows.map((r) => `${r.label}: ${r.value}`).join("\n"),
      html: renderBrandedEmailHtml({
        eyebrow: "Concierge Desk Message",
        heading: record.full_name,
        rows,
        cta: { label: "Reply by Email", href: `mailto:${record.email}` },
      }),
    });

    return NextResponse.json({ ok: true, message: record }, { status: 201 });
  } catch (err) {
    console.error("[api/contact] error:", err);
    return NextResponse.json({ error: "Failed to save message" }, { status: 500 });
  }
}
