import {
  SHEET_CONTAINER_CLASS,
  SHEET_NUMERAL_CLASS,
  SHEET_TEAR_COPY,
} from "@/constants/landing/sheet";
import { cn } from "@/lib/utils";
import type { SheetDayProps } from "@/types/landing/sheet";

export function SheetTear({ sheets }: SheetDayProps) {
  const { tomorrow } = sheets;

  return (
    <section className={SHEET_CONTAINER_CLASS}>
      <div
        aria-hidden="true"
        className="relative h-0 border-t-2 border-dashed border-foreground"
      >
        <span className="absolute -top-[11px] right-0 bg-background pl-2.5 text-xs font-bold">
          {SHEET_TEAR_COPY.tear}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-x-5 border-b-2 border-foreground lg:grid-cols-12">
        <div className="h-[clamp(150px,17vw,250px)] overflow-hidden lg:col-span-6">
          <div className="sheet-surface">
            <p
              aria-hidden="true"
              className={cn(
                SHEET_NUMERAL_CLASS,
                "-ml-[0.06em] -mt-[0.2em] animate-sheet-tear text-[clamp(220px,32vw,460px)] text-paper-2",
              )}
            >
              {tomorrow.day}
            </p>
          </div>
        </div>
        <div className="sheet-rise flex flex-col justify-end gap-6 py-8 lg:col-span-6 lg:items-end lg:text-right">
          <div>
            <p className="text-[22px] leading-tight font-bold tracking-[-0.02em]">
              {SHEET_TEAR_COPY.title}
            </p>
            <p className="mt-1.5 text-base text-muted-foreground">
              {SHEET_TEAR_COPY.next(tomorrow.longDate, tomorrow.dayOfYear)}
            </p>
          </div>
          <div className="flex flex-col gap-0.5 lg:items-end">
            <s className="text-lg font-semibold text-muted-foreground decoration-signal decoration-2">
              {SHEET_TEAR_COPY.struck}
            </s>
            <span className="text-2xl font-extrabold tracking-[-0.03em]">
              {SHEET_TEAR_COPY.current}
            </span>
          </div>
          <div className="flex max-w-full flex-col gap-1 lg:items-end">
            <code className="bg-foreground px-3 py-2 font-mono text-[13px] [overflow-wrap:anywhere] text-background">
              {SHEET_TEAR_COPY.curl}
            </code>
            <span className="text-sm text-muted-foreground italic">
              {SHEET_TEAR_COPY.whole}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
