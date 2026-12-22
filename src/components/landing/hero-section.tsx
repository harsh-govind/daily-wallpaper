import { HeroDemo } from "@/components/landing/hero-demo";
import { PrimaryCta } from "@/components/landing/primary-cta";
import { Button } from "@/components/ui/button";
import { PAGE_CONTAINER_CLASS } from "@/constants/app/shell";
import { HERO_COPY, HOME_LINKS } from "@/constants/landing/home";
import { heroCountdown, heroDays } from "@/lib/landing/home";
import { cn } from "@/lib/utils";
import type { HeroSectionProps } from "@/types/landing/home";

export function HeroSection({ todayKey }: HeroSectionProps) {
  return (
    <section
      className={cn(
        PAGE_CONTAINER_CLASS,
        "grid grid-cols-1 items-center gap-10 pt-10 pb-16 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 lg:pt-10 lg:pb-20",
      )}
    >
      <div>
        <h1 className="text-[clamp(2.5rem,5.2vw,4rem)] leading-[1.04] font-bold tracking-[-0.035em] text-balance">
          {HERO_COPY.title}
        </h1>
        <p className="mt-5 max-w-[32em] text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl sm:leading-relaxed">
          {HERO_COPY.lead}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PrimaryCta />
          <Button size="lg" variant="outline" asChild>
            <a href={HOME_LINKS.how}>{HERO_COPY.how}</a>
          </Button>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{HERO_COPY.facts}</p>
      </div>
      <HeroDemo days={heroDays(todayKey)} countdown={heroCountdown(todayKey)} />
    </section>
  );
}
