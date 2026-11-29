import { NextResponse } from "next/server";
import { createCorporateEnquiry } from "@/lib/db";
import { renderBrandedEmailHtml, sendNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const company = String(body.company || "").trim();
    const contactName = String(body.contactName || "").trim();
    const workEmail = String(body.workEmail || "").trim();
    const phone = String(body.phone || "").trim();
    const monthlyRides = String(body.monthlyRides || "").trim();
    const requirements = String(body.requirements || "").trim();

    if (company.length < 2) {
      return NextResponse.json({ error: "Company name is required" }, { status: 400 });
    }
    if (contactName.length < 2) {
      return NextResponse.json({ error: "Contact name is required" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      return NextResponse.json({ error: "Valid work email is required" }, { status: 400 });
    }

    const record = createCorporateEnquiry({
      company: company.slice(0, 120),
      contact_name: contactName.slice(0, 100),
      work_email: workEmail.slice(0, 140),
      phone: phone.slice(0, 40),
      monthly_rides: monthlyRides.slice(0, 40),
      requirements: requirements.slice(0, 1500),
      locale: String(body.locale || "en"),
    });

    const rows = [
      { label: "Enquiry", value: `#${record.id}` },
      { label: "Company", value: record.company },
      { label: "Contact", value: record.contact_name },
      { label: "Work Email", value: record.work_email },
      { label: "Phone", value: record.phone || "-" },
      { label: "Monthly Volume", value: record.monthly_rides || "-" },
      { label: "Requirements", value: record.requirements || "-" },
    ];

    await sendNotificationEmail({
      subject: `[PrimeCarGeo] Corporate Enquiry #${record.id}: ${record.company}`,
      text: rows.map((r) => `${r.label}: ${r.value}`).join("\n"),
      html: renderBrandedEmailHtml({
        eyebrow: "Corporate Account Enquiry",
        heading: record.company,
        intro: "A new corporate mobility enquiry has been submitted.",
        rows,
        cta: { label: "Reply by Email", href: `mailto:${record.work_email}` },
      }),
    });

    return NextResponse.json({ ok: true, enquiry: record }, { status: 201 });
  } catch (err) {
    console.error("[api/corporate] error:", err);
    return NextResponse.json({ error: "Failed to save corporate enquiry" }, { status: 500 });
  }
}
