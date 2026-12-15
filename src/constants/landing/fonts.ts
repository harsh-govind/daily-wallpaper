import { Doto, Geist } from "next/font/google";

const LANDING_SANS = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const LANDING_DOTO = Doto({
  variable: "--font-doto",
  weight: "variable",
  axes: ["ROND"],
  subsets: ["latin"],
  preload: true,
  adjustFontFallback: false,
});

export const LANDING_FONT_CLASSES = `${LANDING_SANS.variable} ${LANDING_DOTO.variable}`;
