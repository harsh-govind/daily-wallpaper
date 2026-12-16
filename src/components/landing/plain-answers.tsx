import { LANDING_FAQ } from "@/constants/landing/content";
import {
  SHEET_ANSWERS_COPY,
  SHEET_CONTAINER_CLASS,
  SHEET_IDS,
  SHEET_LABEL_CLASS,
  SHEET_SECTION_TITLE_CLASS,
} from "@/constants/landing/sheet";
import { cn } from "@/lib/utils";

export function PlainAnswers() {
  const titleId = `${SHEET_IDS.answers}-title`;

  return (
    <section id={SHEET_IDS.answers} aria-labelledby={titleId} className={cn(SHEET_CONTAINER_CLASS, "scroll-mt-6")}>
      <div className="grid grid-cols-1 gap-x-5 gap-y-10 border-t-2 border-foreground py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className={SHEET_LABEL_CLASS}>{SHEET_ANSWERS_COPY.label}</span>
          <h2 id={titleId} className={cn(SHEET_SECTION_TITLE_CLASS, "mt-3")}>
            {SHEET_ANSWERS_COPY.title}
          </h2>
        </div>
        <dl className="min-w-0 border-b border-foreground lg:col-span-7 lg:col-start-6">
          {LANDING_FAQ.map((item) => (
            <div key={item.question} className="border-t border-foreground pt-[18px] pb-[22px]">
              <dt className="text-xl font-bold tracking-[-0.02em] text-balance">{item.question}</dt>
              <dd className="mt-2 max-w-[60ch] text-[17px] leading-normal text-pretty text-muted-foreground">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
