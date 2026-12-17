import type { CSSProperties } from "react";

import Link from "next/link";

import {
  SHEET_CONTAINER_CLASS,
  SHEET_HOW_COPY,
  SHEET_IDS,
  SHEET_LABEL_CLASS,
  SHEET_LINKS,
  SHEET_NUMERAL_CLASS,
  SHEET_SECTION_TITLE_CLASS,
} from "@/constants/landing/sheet";
import { cn } from "@/lib/utils";

export function SheetHow() {
  const lastStep = SHEET_HOW_COPY.steps.length - 1;

  return (
    <section
      id={SHEET_IDS.how}
      aria-labelledby={`${SHEET_IDS.how}-title`}
      className={cn(SHEET_CONTAINER_CLASS, "scroll-mt-6")}
    >
      <div className="grid grid-cols-1 gap-x-5 gap-y-12 border-b-2 border-foreground py-24 lg:grid-cols-12">
        <div className="sheet-rise lg:col-span-3">
          <span className={SHEET_LABEL_CLASS}>{SHEET_HOW_COPY.label}</span>
          <h2
            id={`${SHEET_IDS.how}-title`}
            className={cn(SHEET_SECTION_TITLE_CLASS, "mt-3")}
          >
            {SHEET_HOW_COPY.title}
          </h2>
          <Link
            href={SHEET_LINKS.guide}
            className="mt-5 inline-block text-sm font-bold underline-offset-[3px] outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-foreground"
          >
            {SHEET_HOW_COPY.guide}
          </Link>
        </div>
        <ol
          role="list"
          className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:col-start-5"
        >
          {SHEET_HOW_COPY.steps.map((step, index) => {
            const last = index === lastStep;

            return (
              <li
                key={step.title}
                style={{ "--rise": index } as CSSProperties}
                className={cn(
                  "sheet-rise border-t-2 pt-3.5",
                  last ? "border-signal" : "border-foreground",
                )}
              >
                <p
                  className={cn(
                    SHEET_NUMERAL_CLASS,
                    "sheet-grow origin-bottom-left whitespace-nowrap",
                    last
                      ? "text-[clamp(56px,6.5vw,100px)] text-signal"
                      : "text-[clamp(80px,8vw,120px)]",
                  )}
                >
                  {step.mark}
                </p>
                <h3 className="mt-6 text-[21px] font-bold tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-normal text-pretty text-muted-foreground">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
