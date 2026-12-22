import { Figtree, Geist_Mono } from "next/font/google";

const APP_SANS = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: "variable",
});

const APP_MONO = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const APP_FONT_CLASSES = `${APP_SANS.variable} ${APP_MONO.variable}`;
