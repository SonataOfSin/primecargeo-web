import {
  Noto_Sans,
  Noto_Sans_Georgian,
  Noto_Serif,
  Noto_Serif_Georgian,
} from "next/font/google";

export const notoSerif = Noto_Serif({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-noto-serif",
  preload: false,
});

export const notoSans = Noto_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-noto-sans",
  preload: false,
});

export const notoSerifKa = Noto_Serif_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-noto-serif-ka",
  preload: false,
});

export const notoSansKa = Noto_Sans_Georgian({
  subsets: ["georgian"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-noto-sans-ka",
  preload: false,
});
