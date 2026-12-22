import { ClosingSection } from "@/components/landing/closing-section";
import { DevicesSection } from "@/components/landing/devices-section";
import { FaqSection } from "@/components/landing/faq-section";
import { FeaturedSection } from "@/components/landing/featured-section";
import { HeroSection } from "@/components/landing/hero-section";
import { HowSection } from "@/components/landing/how-section";
import { TimeZoneSync } from "@/components/landing/time-zone-sync";
import { PageShell } from "@/components/layout/page-shell";
import { LandingDeviceProvider } from "@/contexts/landing/landing-device-context";
import { LandingEnvironmentProvider } from "@/contexts/landing/landing-environment-context";
import { deviceKindForVisitor } from "@/lib/landing/environment";
import type { LandingPageProps } from "@/types/landing/page";

export function LandingPage({ todayKey, environment }: LandingPageProps) {
  return (
    <LandingEnvironmentProvider initial={environment}>
      <TimeZoneSync todayKey={todayKey} />
      <LandingDeviceProvider initial={deviceKindForVisitor(environment)}>
        <PageShell wide>
          <HeroSection todayKey={todayKey} />
          <HowSection />
          <FeaturedSection />
          <DevicesSection todayKey={todayKey} />
          <FaqSection />
          <ClosingSection />
        </PageShell>
      </LandingDeviceProvider>
    </LandingEnvironmentProvider>
  );
}
