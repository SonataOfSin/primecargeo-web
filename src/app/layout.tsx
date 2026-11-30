import type { Metadata, Viewport } from "next";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0D0C0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: "PrimeCarGeo | Luxury Mercedes-Benz Chauffeur & Airport Transfers in Georgia",
  description:
    "Private black Mercedes-Benz chauffeur service in Tbilisi and across Georgia. Fixed-rate TBS airport transfers, hourly hire, and private tours.",
  verification: {
    google: "y8Og8U9mqu-EA0Dt2qG4mVTPO7eFYjv1p1-FFLiTiDU",
    other: {
      "msvalidate.01": "474AD09B74EE34A126B94621C07A5BBF",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
      </head>
      <body className="bg-[var(--color-onyx)] text-[var(--color-ink-light)] antialiased">
        {children}
      </body>
    </html>
  );
}
