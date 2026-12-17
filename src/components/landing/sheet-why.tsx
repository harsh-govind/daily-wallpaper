import type { CSSProperties } from "react";

import {
  SHEET_CONTAINER_CLASS,
  SHEET_IDS,
  SHEET_LABEL_CLASS,
  SHEET_NUMERAL_CLASS,
  SHEET_SECTION_TITLE_CLASS,
  SHEET_STATS,
  SHEET_WHY_COPY,
} from "@/constants/landing/sheet";
import { cn } from "@/lib/utils";

export function SheetWhy() {
  const titleId = `${SHEET_IDS.why}-title`;

  return (
    <section
      id={SHEET_IDS.why}
      aria-labelledby={titleId}
      className={cn(SHEET_CONTAINER_CLASS, "mt-14")}
    >
      <div className="grid grid-cols-1 gap-x-5 gap-y-12 border-t-2 border-foreground py-24 lg:grid-cols-12">
        <div className="sheet-rise lg:col-span-4">
          <span className={SHEET_LABEL_CLASS}>{SHEET_WHY_COPY.label}</span>
          <h2 id={titleId} className={cn(SHEET_SECTION_TITLE_CLASS, "mt-3")}>
            {SHEET_WHY_COPY.title}
          </h2>
          <p className="mt-4 max-w-[22em] text-[17px] leading-normal text-pretty text-muted-foreground">
            {SHEET_WHY_COPY.body}
          </p>
          <p className="mt-6 bg-foreground px-4 py-3.5 font-mono text-sm font-semibold [overflow-wrap:anywhere] text-background">
            {SHEET_WHY_COPY.urlBase}
            <span className="text-signal">{SHEET_WHY_COPY.urlId}</span>
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-5 lg:col-span-7 lg:col-start-6">
          {SHEET_STATS.map((stat, index) => (
            <div
              key={stat.title}
              style={{ "--rise": index % 2 } as CSSProperties}
              className="sheet-rise flex flex-col border-t-2 border-foreground pt-3.5 pb-10"
            >
              <dt className="order-2 mt-4 text-[17px] leading-snug">
                <strong>{stat.title}</strong>{" "}
                <span className="text-muted-foreground">{stat.body}</span>
              </dt>
              <dd
                className={cn(
                  SHEET_NUMERAL_CLASS,
                  "sheet-grow order-1 origin-bottom-left text-[clamp(80px,8vw,120px)]",
                  stat.signal && "text-signal",
                )}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
