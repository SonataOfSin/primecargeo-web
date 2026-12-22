const envContactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const envFacebookUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim();

export const SITE_CONFIG = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || "PrimeCarGeo",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://primecargeo.com").replace(/\/$/, ""),
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "995595140106",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+995 595 14 01 06 / +995 595 01 01 51",
  contactEmail:
    !envContactEmail || envContactEmail === "n.chigladze112@gmail.com"
      ? "dispatch@primecargeo.com"
      : envContactEmail,
  socials: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/primecargeo/",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || "",
    facebook:
      !envFacebookUrl || envFacebookUrl.includes("profile.php?id=61596893708630")
        ? "https://www.facebook.com/primecargeo"
        : envFacebookUrl,
  },
  address: {
    streetAddress: "Rustaveli Avenue",
    addressLocality: "Tbilisi",
    addressRegion: "Tbilisi",
    postalCode: "0108",
    addressCountry: "GE",
  },
  geo: {
    latitude: 41.6930929,
    longitude: 44.8019041,
  },
  showReviews: true,
} as const;

export const LOCATION_SUGGESTIONS = [
  "Tbilisi",
  "Tbilisi Airport (TBS)",
  "Tbilisi city center",
  "Kutaisi",
  "Kutaisi Airport (KUT)",
  "Batumi",
  "Batumi Airport (BUS)",
  "Kazbegi (Stepantsminda)",
  "Gudauri",
  "Bakuriani",
  "Borjomi",
  "Akhaltsikhe",
  "Vardzia",
  "Uplistsikhe",
  "Gori",
  "Mtskheta",
  "Ananuri",
  "Sighnaghi",
  "Telavi",
  "Kvareli",
  "Kakheti Wine Region",
  "Rustavi",
  "Zugdidi",
  "Mestia",
  "Ushguli",
  "Poti",
  "Kobuleti",
  "Sarpi Border",
  "Lagodekhi",
  "Chiatura",
  "Martvili",
  "Okatse Canyon",
  "Prometheus Cave",
] as const;

export function parsePhoneNumbers(
  phoneDisplay: string,
): Array<{ display: string; href: string }> {
  return phoneDisplay
    .split(/[\/,|·]+/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((display) => ({
      display,
      href: `tel:${display.replace(/[^\d+]/g, "")}`,
    }));
}
