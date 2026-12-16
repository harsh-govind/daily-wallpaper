import { Geist_Mono, Schibsted_Grotesk } from "next/font/google";

const APP_SANS = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: "variable",
});

const APP_MONO = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const APP_FONT_CLASSES = `${APP_SANS.variable} ${APP_MONO.variable}`;
