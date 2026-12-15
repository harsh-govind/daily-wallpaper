import { SetupActions } from "@/components/landing/setup-actions";
import { SECTION_IDS, SETUP_PANEL_COPY, SETUP_STEP_NOTES } from "@/constants/landing/sections";
import { SETUP_STEPS } from "@/constants/shortcuts/setup";
import { stepSentence } from "@/lib/landing/sections";
import type { SetupPanelProps } from "@/types/landing/sections";

export function SetupPanel({ installUrl }: SetupPanelProps) {
  const titleId = `${SECTION_IDS.setup}-title`;

  return (
    <section id={SECTION_IDS.setup} aria-labelledby={titleId} className="scroll-mt-6">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 md:py-32 lg:px-12">
        <h2
          id={titleId}
          className="text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-lp-ink"
        >
          {SETUP_PANEL_COPY.title}
        </h2>
        <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.55] font-medium text-lp-ink">{SETUP_PANEL_COPY.photoNote}</p>
        <div className="mt-10 grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <ol role="list" className="max-w-[60ch] min-w-0 border-t border-lp-line lg:col-span-7">
            {SETUP_STEPS.map((step, index) => (
              <li
                key={step.id}
                className="grid grid-cols-[2rem_minmax(0,1fr)] border-b border-lp-line py-5 text-[17px] leading-[1.55] text-pretty text-lp-ink-2"
              >
                <span aria-hidden="true" className="text-lp-ink-2 tabular-nums">
                  {`${index + 1}.`}
                </span>
                <p>
                  <span className="font-semibold text-lp-ink">{`${step.title}. `}</span>
                  {stepSentence([step.body, ...("bullets" in step ? step.bullets : []), SETUP_STEP_NOTES[step.id] ?? ""])}
                </p>
              </li>
            ))}
          </ol>
          <div className="order-first min-w-0 lg:order-none lg:col-span-4 lg:col-start-9">
            <SetupActions installUrl={installUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}
