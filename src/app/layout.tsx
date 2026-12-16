import type { Metadata, Viewport } from "next";

import { AppProvider } from "@/components/providers/app-provider";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Toaster } from "@/components/ui/sonner";
import { APP_FONT_CLASSES } from "@/constants/app/fonts";
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE, BRAND_COLORS } from "@/constants/app/site";
import { THEME_INIT_SCRIPT } from "@/constants/theme/theme";
import { siteUrl } from "@/lib/app/site-url";
import type { RootLayoutProps } from "@/types/components/common";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: `${APP_NAME} · ${APP_TAGLINE}`, template: `%s · ${APP_NAME}` },
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  openGraph: { type: "website", siteName: APP_NAME, title: APP_NAME, description: APP_DESCRIPTION },
  twitter: { card: "summary_large_image", title: APP_NAME, description: APP_DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: BRAND_COLORS.paper },
    { media: "(prefers-color-scheme: dark)", color: BRAND_COLORS.ink },
  ],
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${APP_FONT_CLASSES} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only z-50 bg-foreground px-3 py-2 text-sm text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <AppProvider>{children}</AppProvider>
        <ThemeToggle floating />
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
