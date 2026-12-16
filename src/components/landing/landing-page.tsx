import { PlainAnswers } from "@/components/landing/plain-answers";
import { SheetClosing } from "@/components/landing/sheet-closing";
import { SheetHeader } from "@/components/landing/sheet-header";
import { SheetHero } from "@/components/landing/sheet-hero";
import { SheetHow } from "@/components/landing/sheet-how";
import { SheetTear } from "@/components/landing/sheet-tear";
import { SheetTemplates } from "@/components/landing/sheet-templates";
import { SheetWhy } from "@/components/landing/sheet-why";
import { TimeZoneSync } from "@/components/landing/time-zone-sync";
import { SiteFooter } from "@/components/layout/site-footer";
import { LandingEnvironmentProvider } from "@/contexts/landing/landing-environment-context";
import { sheetSheets } from "@/lib/landing/sheet";
import type { LandingPageProps } from "@/types/landing/page";

export function LandingPage({ todayKey, installUrl, environment }: LandingPageProps) {
  const sheets = sheetSheets(todayKey);

  return (
    <div data-landing className="flex min-h-screen flex-1 flex-col bg-background font-sans text-foreground">
      <TimeZoneSync todayKey={todayKey} />
      <LandingEnvironmentProvider initial={environment}>
        <SheetHeader today={sheets.today} />
        <main id="main-content" className="flex flex-1 flex-col">
          <SheetHero sheets={sheets} />
          <SheetTear sheets={sheets} />
          <SheetHow installUrl={installUrl} />
          <SheetTemplates todayKey={todayKey} />
          <SheetWhy />
          <PlainAnswers />
          <SheetClosing sheets={sheets} />
        </main>
        <SiteFooter className="max-w-[1360px] px-[clamp(18px,3.5vw,40px)]" />
      </LandingEnvironmentProvider>
    </div>
  );
}
