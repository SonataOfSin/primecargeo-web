import {
  EB_Garamond,
  Instrument_Serif,
  Manrope,
  Noto_Sans,
  Noto_Sans_Georgian,
  Noto_Serif,
  Noto_Serif_Georgian,
} from "next/font/google";
import localFont from "next/font/local";

export const lariFont = localFont({
  src: "../app/fonts/noto-sans-lari.woff2",
  weight: "400 500",
  display: "swap",
  preload: false,
  variable: "--font-lari",
  declarations: [{ prop: "unicode-range", value: "U+20BE" }],
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
  preload: false,
});

export const ebGaramond = EB_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-eb-garamond",
  preload: false,
});

export const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
  preload: false,
});

export const notoSerif = Noto_Serif({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-noto-serif",
  preload: false,
});

export const notoSans = Noto_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-sans",
  preload: false,
});

export const notoSerifKa = Noto_Serif_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-serif-ka",
  preload: false,
});

export const notoSansKa = Noto_Sans_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-sans-ka",
  preload: false,
});
