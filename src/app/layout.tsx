import type { Metadata, Viewport } from "next";
import {
  Noto_Sans,
  Noto_Sans_Georgian,
  Noto_Serif,
  Noto_Serif_Georgian,
} from "next/font/google";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-serif",
});

const notoSerifGeorgian = Noto_Serif_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-serif-ge",
});

const notoSans = Noto_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-sans",
});

const notoSansGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-sans-ge",
});

export const viewport: Viewport = {
  themeColor: "#11100E",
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
      className={`${notoSerif.variable} ${notoSerifGeorgian.variable} ${notoSans.variable} ${notoSansGeorgian.variable}`}
    >
      <body className="bg-[var(--color-ink)] text-[var(--color-ink-light)] antialiased">
        {children}
      </body>
    </html>
  );
}
