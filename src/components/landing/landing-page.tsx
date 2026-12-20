import { PlainAnswers } from "@/components/landing/plain-answers";
import { SheetClosing } from "@/components/landing/sheet-closing";
import { SheetDesktop } from "@/components/landing/sheet-desktop";
import { SheetHeader } from "@/components/landing/sheet-header";
import { SheetHero } from "@/components/landing/sheet-hero";
import { SheetHow } from "@/components/landing/sheet-how";
import { SheetTear } from "@/components/landing/sheet-tear";
import { SheetTemplates } from "@/components/landing/sheet-templates";
import { SheetWhy } from "@/components/landing/sheet-why";
import { StackSheet } from "@/components/landing/stack-sheet";
import { TimeZoneSync } from "@/components/landing/time-zone-sync";
import { SiteFooter } from "@/components/layout/site-footer";
import { SHEET_STACK_COUNT } from "@/constants/landing/sheet";
import { LandingEnvironmentProvider } from "@/contexts/landing/landing-environment-context";
import { stackScope, sheetSheets } from "@/lib/landing/sheet";
import type { LandingPageProps } from "@/types/landing/page";
import type { StackStyle } from "@/types/landing/sheet";

export function LandingPage({ todayKey, environment }: LandingPageProps) {
  const sheets = sheetSheets(todayKey);

  return (
    <div data-landing className="flex min-h-screen flex-1 flex-col bg-background font-sans text-foreground">
      <TimeZoneSync todayKey={todayKey} />
      <LandingEnvironmentProvider initial={environment}>
        <SheetHeader today={sheets.today} />
        <main
          id="main-content"
          style={{ "--stack-scope": stackScope(SHEET_STACK_COUNT) } as StackStyle}
          className="sheet-stack flex flex-1 flex-col"
        >
          <StackSheet index={0}>
            <SheetHero sheets={sheets} />
          </StackSheet>
          <StackSheet index={1}>
            <SheetTear sheets={sheets} />
          </StackSheet>
          <StackSheet index={2}>
            <SheetHow />
          </StackSheet>
          <StackSheet index={3}>
            <SheetTemplates todayKey={todayKey} />
          </StackSheet>
          <StackSheet index={4}>
            <SheetDesktop todayKey={todayKey} />
          </StackSheet>
          <StackSheet index={5}>
            <SheetWhy />
          </StackSheet>
          <StackSheet index={6}>
            <PlainAnswers />
          </StackSheet>
          <StackSheet index={7} last>
            <SheetClosing sheets={sheets} />
          </StackSheet>
        </main>
        <SiteFooter className="max-w-[1360px] px-[clamp(18px,3.5vw,40px)]" />
      </LandingEnvironmentProvider>
    </div>
  );
}
