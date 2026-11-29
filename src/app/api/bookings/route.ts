import { NextResponse } from "next/server";
import { createBooking, getSiteSettings } from "@/lib/db";
import { renderBrandedEmailHtml, sendNotificationEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const serviceType = String(body.serviceType || "").trim();
    const pickup = String(body.pickup || "").trim();
    const dropoff = String(body.dropoff || "").trim();
    const pickupDatetime = String(body.pickupDatetime || "").trim();
    const vehicleName = String(body.vehicleName || "").trim();
    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();

    if (pickup.length < 2 || pickup.length > 160) {
      return NextResponse.json({ error: "Invalid pickup location" }, { status: 400 });
    }
    if (dropoff.length < 2 || dropoff.length > 160) {
      return NextResponse.json({ error: "Invalid drop-off location" }, { status: 400 });
    }
    if (!pickupDatetime) {
      return NextResponse.json({ error: "Date & time is required" }, { status: 400 });
    }
    if (fullName.length < 2 || fullName.length > 100) {
      return NextResponse.json({ error: "Full name is required" }, { status: 400 });
    }
    if (phone.length < 6 || phone.length > 30) {
      return NextResponse.json({ error: "Valid phone/WhatsApp is required" }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const record = createBooking({
      service_type: serviceType || "Airport transfer",
      pickup,
      dropoff,
      pickup_datetime: pickupDatetime,
      vehicle_id: body.vehicleId ? Number(body.vehicleId) : null,
      vehicle_name: vehicleName || "Mercedes-Benz V-Class",
      passengers: Math.min(20, Math.max(1, Number(body.passengers || 2))),
      luggage: Math.min(20, Math.max(0, Number(body.luggage || 2))),
      flight_number: String(body.flightNumber || "").trim().slice(0, 20),
      meet_and_greet: body.meetAndGreet !== false,
      full_name: fullName,
      phone,
      email,
      notes: String(body.notes || "").trim().slice(0, 1000),
      locale: String(body.locale || "en"),
      currency: String(body.currency || "GEL"),
    });

    const rows = [
      { label: "Reference", value: `#${record.id}` },
      { label: "Customer", value: record.full_name },
      { label: "Phone / WhatsApp", value: record.phone },
      { label: "Email", value: record.email || "-" },
      { label: "Service", value: record.service_type },
      { label: "Route", value: `${record.pickup} → ${record.dropoff}` },
      { label: "Date & Time", value: record.pickup_datetime.replace("T", " ") },
      { label: "Vehicle", value: record.vehicle_name },
      { label: "Party", value: `${record.passengers} guests · ${record.luggage} bags` },
      { label: "Flight", value: record.flight_number || "-" },
      { label: "Meet & Greet", value: record.meet_and_greet ? "Yes (arrivals name sign)" : "No" },
      { label: "Language / Currency", value: `${record.locale.toUpperCase()} / ${record.currency}` },
      { label: "Notes", value: record.notes || "-" },
    ];

    const textSummary = rows.map((r) => `${r.label}: ${r.value}`).join("\n");
    const cleanClientPhone = record.phone.replace(/[^\d]/g, "");

    await sendNotificationEmail({
      subject: `[PrimeCarGeo] New Booking #${record.id}: ${record.vehicle_name}`,
      text: textSummary,
      html: renderBrandedEmailHtml({
        eyebrow: "New Reservation Request",
        heading: `Booking #${record.id} · ${record.vehicle_name}`,
        intro: "A new private chauffeur request has been saved in PrimeCarGeo Operations.",
        rows,
        cta: cleanClientPhone
          ? {
              label: "Reply on WhatsApp",
              href: `https://wa.me/${cleanClientPhone}`,
            }
          : undefined,
      }),
    });

    if (record.email) {
      const settings = getSiteSettings();
      const clientCopy =
        record.locale === "ru"
          ? {
              subject: `PrimeCarGeo — Заявка #${record.id} получена`,
              eyebrow: "Подтверждение получения заявки",
              heading: `Спасибо, ${record.full_name.split(/\s+/)[0]}`,
              intro:
                "Мы получили детали вашей поездки. Координатор проверит наличие автомобиля и подтвердит итоговую стоимость в письменном виде в ближайшее время.",
              cta: "Написать в WhatsApp",
            }
          : record.locale === "ka"
            ? {
                subject: `PrimeCarGeo — ჯავშნის მოთხოვნა #${record.id} მიღებულია`,
                eyebrow: "მოთხოვნის დადასტურება",
                heading: `გმადლობთ, ${record.full_name.split(/\s+/)[0]}`,
                intro:
                  "თქვენი მგზავრობის დეტალები მიღებულია. ჩვენი კოორდინატორი მალე დაგიდასტურებთ ავტომობილსა და საბოლოო ტარიფს წერილობით.",
                cta: "მოგვწერეთ WhatsApp-ში",
              }
            : {
                subject: `PrimeCarGeo — Request #${record.id} received`,
                eyebrow: "Reservation Request Received",
                heading: `Thank you, ${record.full_name.split(/\s+/)[0]}`,
                intro:
                  "We have received your journey details. A PrimeCarGeo coordinator will confirm vehicle availability and your final fixed rate in writing shortly.",
                cta: "Message Concierge on WhatsApp",
              };

      await sendNotificationEmail({
        to: record.email,
        subject: clientCopy.subject,
        text: `${clientCopy.heading}\n\n${clientCopy.intro}\n\n${textSummary}`,
        html: renderBrandedEmailHtml({
          eyebrow: clientCopy.eyebrow,
          heading: clientCopy.heading,
          intro: clientCopy.intro,
          rows: rows.filter((r) => r.label !== "Language / Currency"),
          cta: {
            label: clientCopy.cta,
            href: `https://wa.me/${settings.whatsapp_number}`,
          },
          footerNote: `PrimeCarGeo · ${settings.phone_display} · ${settings.contact_email}`,
        }),
      });
    }

    return NextResponse.json({ ok: true, booking: record }, { status: 201 });
  } catch (err) {
    console.error("[api/bookings] error:", err);
    return NextResponse.json({ error: "Failed to save booking request" }, { status: 500 });
  }
}
