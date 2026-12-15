import { LANDING_FAQ } from "@/constants/landing/content";
import { PLAIN_ANSWERS_COPY, SECTION_IDS } from "@/constants/landing/sections";
import type { PlainAnswersProps } from "@/types/landing/sections";

export function PlainAnswers({ questions = LANDING_FAQ }: PlainAnswersProps) {
  const titleId = `${SECTION_IDS.answers}-title`;

  return (
    <section id={SECTION_IDS.answers} aria-labelledby={titleId} className="scroll-mt-6">
      <div className="mx-auto grid w-full max-w-[1440px] gap-x-8 gap-y-10 px-4 py-24 sm:px-6 md:py-32 lg:px-12 lg:grid-cols-12">
        <h2
          id={titleId}
          className="text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-lp-ink lg:col-span-4"
        >
          {PLAIN_ANSWERS_COPY.title}
        </h2>
        <dl className="max-w-[60ch] min-w-0 divide-y divide-lp-line border-y border-lp-line lg:col-span-7 lg:col-start-6">
          {questions.map((item) => (
            <div key={item.question} className="py-6">
              <dt className="text-[17px] leading-[1.4] font-semibold text-balance text-lp-ink">{item.question}</dt>
              <dd className="mt-2 text-[17px] leading-[1.55] text-pretty text-lp-ink-2">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
