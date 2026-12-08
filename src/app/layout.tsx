import type { Metadata, Viewport } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { ebGaramond, instrumentSerif, lariFont, manrope } from "@/lib/fonts";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0E150F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: "Mercedes-Benz Chauffeur Tbilisi & Georgia | PrimeCarGeo",
  description:
    "Private black Mercedes-Benz chauffeur service in Tbilisi & Georgia. Fixed-rate TBS airport transfers, Maybach, S-Class & V-Class. Book 24/7.",
  verification: {
    google: "y8Og8U9mqu-EA0Dt2qG4mVTPO7eFYjv1p1-FFLiTiDU",
    other: {
      "msvalidate.01": "474AD09B74EE34A126B94621C07A5BBF",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${lariFont.variable} ${instrumentSerif.variable} ${ebGaramond.variable} ${manrope.variable}`}
    >
      <body className="bg-[var(--color-paper)] text-[var(--color-ink-dark)] antialiased">
        {children}
      </body>
    </html>
  );
}
