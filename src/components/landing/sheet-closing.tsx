import { PrimaryCta } from "@/components/landing/primary-cta";
import {
  SHEET_CLOSING_COPY,
  SHEET_CONTAINER_CLASS,
  SHEET_LABEL_CLASS,
  SHEET_LINKS,
  SHEET_NUMERAL_CLASS,
} from "@/constants/landing/sheet";
import { cn } from "@/lib/utils";
import type { SheetDayProps } from "@/types/landing/sheet";
import { SignalStop } from "@/components/brand/signal-stop";

export function SheetClosing({ sheets }: SheetDayProps) {
  const { tomorrow } = sheets;

  return (
    <section className="dark bg-background text-foreground">
      <div
        className={cn(
          SHEET_CONTAINER_CLASS,
          "grid grid-cols-1 items-end gap-x-5 gap-y-10 pt-20 pb-22 lg:grid-cols-12",
        )}
      >
        <div className="lg:col-span-7">
          <span className={SHEET_LABEL_CLASS}>
            {SHEET_CLOSING_COPY.label(tomorrow.dayOfYear)}
          </span>
          <div className="mt-5">
            <p
              aria-hidden="true"
              className={cn(
                SHEET_NUMERAL_CLASS,
                "sheet-grow origin-bottom-left -ml-[0.06em] text-[clamp(140px,22vw,320px)]",
              )}
            >
              {tomorrow.day}
              <SignalStop />
            </p>
          </div>
        </div>
        <div className="sheet-rise lg:col-span-4 lg:col-start-9">
          <h2 className="text-[26px] leading-[1.15] font-bold tracking-[-0.025em] text-balance">
            {SHEET_CLOSING_COPY.title}
          </h2>
          <PrimaryCta href={SHEET_LINKS.templates} className="mt-7" />
        </div>
      </div>
    </section>
  );
}
