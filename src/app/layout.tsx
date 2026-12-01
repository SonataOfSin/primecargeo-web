import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Inter,
  JetBrains_Mono,
  Noto_Sans_Georgian,
  Noto_Serif_Georgian,
} from "next/font/google";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains",
});

const notoSansGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-sans-ge",
});

const notoSerifGeorgian = Noto_Serif_Georgian({
  subsets: ["georgian", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-serif-ge",
});

export const viewport: Viewport = {
  themeColor: "#0D0C0A",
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
      className={`${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable} ${notoSansGeorgian.variable} ${notoSerifGeorgian.variable}`}
    >
      <body className="bg-[var(--color-onyx)] text-[var(--color-ink-light)] antialiased">
        {children}
      </body>
    </html>
  );
}
