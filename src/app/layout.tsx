import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";

import { AppProvider } from "@/components/providers/app-provider";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { THEME_INIT_SCRIPT } from "@/constants/theme/theme";
import type { RootLayoutProps } from "@/types/components/common";

import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wallpaper Garden",
  description: "Template wallpapers",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <AppProvider>{children}</AppProvider>
        <ThemeToggle />
      </body>
    </html>
  );
}
