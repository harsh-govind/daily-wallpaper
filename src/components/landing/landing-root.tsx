import { TimeZoneSync } from "@/components/landing/time-zone-sync";
import { LANDING_FONT_CLASSES } from "@/constants/landing/fonts";
import { LandingEnvironmentProvider } from "@/contexts/landing/landing-environment-context";
import { landingStyle } from "@/lib/landing/color";
import { hueOfDay } from "@/lib/landing/today";
import { cn } from "@/lib/utils";
import type { LandingRootProps } from "@/types/landing/page";

export function LandingRoot({ todayKey, environment, children }: LandingRootProps) {
  return (
    <div
      data-landing
      style={landingStyle(hueOfDay(todayKey))}
      className={cn(LANDING_FONT_CLASSES, "flex min-h-screen flex-1 flex-col bg-lp-bg text-lp-ink")}
    >
      <TimeZoneSync todayKey={todayKey} />
      <LandingEnvironmentProvider initial={environment ?? null}>{children}</LandingEnvironmentProvider>
    </div>
  );
}
