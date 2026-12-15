import { HeroStudio } from "@/components/landing/hero-studio";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingRoot } from "@/components/landing/landing-root";
import { MakerNote } from "@/components/landing/maker-note";
import { MorningScene } from "@/components/landing/morning-scene";
import { PlainAnswers } from "@/components/landing/plain-answers";
import { SetupPanel } from "@/components/landing/setup-panel";
import { ShortcutActions } from "@/components/landing/shortcut-actions";
import { SignOff } from "@/components/landing/sign-off";
import { TodayWall } from "@/components/landing/today-wall";
import { TodaysColour } from "@/components/landing/todays-colour";
import { YearRibbon } from "@/components/landing/year-ribbon";
import { SiteFooter } from "@/components/layout/site-footer";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { hueOfDay } from "@/lib/landing/today";
import type { LandingPageProps } from "@/types/landing/page";

export function LandingPage({ todayKey, timeZone, installUrl, environment }: LandingPageProps) {
  return (
    <LandingRoot todayKey={todayKey} environment={environment}>
      <LandingHeader todayKey={todayKey} className="mx-auto max-w-[1440px]" />
      <main id="main-content" className="flex flex-1 flex-col">
        <HeroStudio
          todayKey={todayKey}
          timeZone={timeZone}
          templateCount={TEMPLATE_DEFINITIONS.length}
          ribbon={<YearRibbon todayKey={todayKey} className="pt-5 lg:pt-4" />}
        />
        <MorningScene todayKey={todayKey} timeZone={timeZone} />
        <TodayWall todayKey={todayKey} />
        <ShortcutActions todayKey={todayKey} timeZone={timeZone} />
        <SetupPanel installUrl={installUrl} />
        <PlainAnswers />
        <MakerNote />
        <SignOff todayKey={todayKey} timeZone={timeZone} />
      </main>
      <SiteFooter className="max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <TodaysColour hue={hueOfDay(todayKey)} />
      </SiteFooter>
    </LandingRoot>
  );
}
