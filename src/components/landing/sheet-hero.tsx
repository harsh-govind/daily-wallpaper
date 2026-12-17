import { GithubMark } from "@/components/brand/github-mark";
import { PrimaryCta } from "@/components/landing/primary-cta";
import { SheetPhone } from "@/components/landing/sheet-phone";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import {
  SHEET_BUTTON_CLASSES,
  SHEET_CONTAINER_CLASS,
  SHEET_HERO_COPY,
  SHEET_LABEL_CLASS,
  SHEET_LINKS,
  SHEET_NUMERAL_CLASS,
} from "@/constants/landing/sheet";
import { formatPercent } from "@/lib/landing/sheet";
import { cn } from "@/lib/utils";
import type { SheetDayProps } from "@/types/landing/sheet";
import { SignalStop } from "@/components/brand/signal-stop";

export function SheetHero({ sheets }: SheetDayProps) {
  const { today, yesterday } = sheets;

  return (
    <section
      className={cn(
        SHEET_CONTAINER_CLASS,
        "grid grid-cols-1 gap-x-5 pt-5 pb-14 lg:grid-cols-12",
      )}
    >
      <div className="min-w-0 lg:col-span-8">
        <div className="sheet-enter grid grid-cols-2 gap-x-5 gap-y-1 border-t border-foreground pt-2 sm:grid-cols-4">
          <span className={SHEET_LABEL_CLASS}>{today.month}</span>
          <span className={SHEET_LABEL_CLASS}>{today.year}</span>
          <span className={SHEET_LABEL_CLASS}>{today.weekday}</span>
          <span className={SHEET_LABEL_CLASS}>
            {SHEET_HERO_COPY.dayOf(today.dayOfYear, today.daysInYear)}
          </span>
        </div>
        <div className="sheet-enter mt-6 flex flex-col gap-x-8 gap-y-6 [--enter:1] md:flex-row md:items-end">
          <p
            aria-hidden="true"
            className={cn(
              SHEET_NUMERAL_CLASS,
              "sheet-lift -ml-[0.06em] shrink-0 text-[clamp(150px,19vw,280px)]",
            )}
          >
            {today.day}
            <SignalStop />
          </p>
          <h1 className="max-w-[13em] pb-1 text-[clamp(34px,3.6vw,52px)] leading-none font-extrabold tracking-[-0.045em] text-balance">
            {SHEET_HERO_COPY.title}
          </h1>
        </div>
        <p className="sheet-enter mt-7 max-w-[34em] text-lg [--enter:2] leading-normal text-pretty text-muted-foreground md:text-xl">
          {SHEET_HERO_COPY.lead(TEMPLATE_DEFINITIONS.length)}
        </p>
        <div className="sheet-enter mt-8 flex flex-wrap gap-3 [--enter:3]">
          <PrimaryCta href={SHEET_LINKS.templates} />
          <a
            href={SHEET_LINKS.repo}
            target="_blank"
            rel="noreferrer"
            className={SHEET_BUTTON_CLASSES.secondary}
          >
            <GithubMark className="size-[17px]" />
            {SHEET_HERO_COPY.source}
          </a>
        </div>
        <p className={cn(SHEET_LABEL_CLASS, "sheet-enter mt-4 [--enter:4]")}>
          {SHEET_HERO_COPY.facts}
        </p>
        <div className="sheet-enter mt-12 [--enter:4]">
          <div className="h-3.5 bg-paper-2">
            <div
              className="sheet-fill h-full bg-signal"
              style={{ width: `${today.percent}%` }}
            />
          </div>
          <div
            className={cn(SHEET_LABEL_CLASS, "mt-2 flex justify-between gap-4")}
          >
            <span>{SHEET_HERO_COPY.yearStart}</span>
            <span className="text-center">
              {SHEET_HERO_COPY.behind(formatPercent(today.percent), today.year)}
            </span>
            <span>{SHEET_HERO_COPY.yearEnd}</span>
          </div>
        </div>
      </div>
      <div className="mt-16 flex min-w-0 justify-center lg:col-span-3 lg:col-start-10 lg:mt-0 lg:justify-end">
        <SheetPhone today={today} yesterday={yesterday} />
      </div>
    </section>
  );
}
