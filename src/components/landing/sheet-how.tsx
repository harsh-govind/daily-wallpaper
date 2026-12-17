import type { CSSProperties } from "react";

import { SetupActions } from "@/components/landing/setup-actions";
import { SETUP_STEPS } from "@/constants/shortcuts/setup";
import {
  SHEET_CONTAINER_CLASS,
  SHEET_HOW_COPY,
  SHEET_IDS,
  SHEET_LABEL_CLASS,
  SHEET_NUMERAL_CLASS,
  SHEET_SECTION_TITLE_CLASS,
  SHEET_SETUP_COPY,
  SHEET_SETUP_NOTES,
} from "@/constants/landing/sheet";
import { stepSentence } from "@/lib/landing/sheet";
import { cn } from "@/lib/utils";
import type { SheetSetupProps } from "@/types/landing/sheet";

export function SheetHow({ installUrl }: SheetSetupProps) {
  const lastStep = SHEET_HOW_COPY.steps.length - 1;

  return (
    <>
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
      <section
        id={SHEET_IDS.setup}
        aria-labelledby={`${SHEET_IDS.setup}-title`}
        className={cn(SHEET_CONTAINER_CLASS, "scroll-mt-6")}
      >
        <div className="grid grid-cols-1 gap-x-5 gap-y-10 border-b-2 border-foreground py-24 lg:grid-cols-12">
          <div className="sheet-rise lg:col-span-3">
            <span className={SHEET_LABEL_CLASS}>{SHEET_SETUP_COPY.label}</span>
            <h2
              id={`${SHEET_IDS.setup}-title`}
              className={cn(SHEET_SECTION_TITLE_CLASS, "mt-3")}
            >
              {SHEET_SETUP_COPY.title}
            </h2>
            <p className="mt-4 text-base leading-normal font-semibold">
              {SHEET_SETUP_COPY.photoNote}
            </p>
          </div>
          <ol
            role="list"
            className="min-w-0 border-t border-foreground lg:col-span-5 lg:col-start-5"
          >
            {SETUP_STEPS.map((step, index) => (
              <li
                key={step.id}
                className="sheet-rise grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-border py-5 text-base leading-normal text-pretty text-muted-foreground"
              >
                <span
                  aria-hidden="true"
                  className="font-bold text-foreground tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>
                  <span className="font-bold text-foreground">{`${step.title}. `}</span>
                  {stepSentence([
                    step.body,
                    ...("bullets" in step ? step.bullets : []),
                    SHEET_SETUP_NOTES[step.id] ?? "",
                  ])}
                </p>
              </li>
            ))}
          </ol>
          <div className="order-first min-w-0 lg:order-none lg:col-span-3 lg:col-start-10">
            <SetupActions installUrl={installUrl} />
          </div>
        </div>
      </section>
    </>
  );
}
