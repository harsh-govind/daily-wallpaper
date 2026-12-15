import { CopyLineButton } from "@/components/landing/copy-line-button";
import { ShortcutRunner } from "@/components/landing/shortcut-runner";
import { SECTION_IDS, SHORTCUT_ACTIONS_COPY, SHORTCUT_SAMPLE_SLUG } from "@/constants/landing/sections";
import { sampleImagePath } from "@/lib/app/routes";
import { curlTemplateUrl } from "@/lib/landing/sections";
import type { ShortcutActionsProps } from "@/types/landing/sections";

export function ShortcutActions({ todayKey, timeZone }: ShortcutActionsProps) {
  const titleId = `${SECTION_IDS.shortcut}-title`;
  const curl = SHORTCUT_ACTIONS_COPY.curl(curlTemplateUrl(SHORTCUT_SAMPLE_SLUG, timeZone));

  return (
    <section id={SECTION_IDS.shortcut} aria-labelledby={titleId} className="scroll-mt-6">
      <div className="mx-auto grid w-full max-w-[1440px] gap-x-8 gap-y-12 px-4 py-24 sm:px-6 md:py-32 lg:px-12 lg:grid-cols-12">
        <h2
          id={titleId}
          className="text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-lp-ink lg:col-span-12"
        >
          {SHORTCUT_ACTIONS_COPY.title}
        </h2>
        <div className="min-w-0 lg:col-span-5">
          <ShortcutRunner sampleUrl={sampleImagePath(SHORTCUT_SAMPLE_SLUG, todayKey)} />
        </div>
        <div className="flex min-w-0 flex-col gap-5 lg:col-span-6 lg:col-start-7">
          {SHORTCUT_ACTIONS_COPY.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[60ch] text-[17px] leading-[1.55] text-pretty text-lp-ink-2 first:text-lp-ink">
              {paragraph}
            </p>
          ))}
          <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.55] text-lp-ink-2">{SHORTCUT_ACTIONS_COPY.curlLead}</p>
          <div className="flex min-w-0 items-center gap-2 border-y border-lp-line py-1.5">
            <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[13px] leading-[1.5] whitespace-nowrap text-lp-ink">
              {curl}
            </code>
            <CopyLineButton text={curl} label={SHORTCUT_ACTIONS_COPY.copyCurl} />
          </div>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] leading-[1.55]">
            <a
              href={SHORTCUT_ACTIONS_COPY.handlerUrl}
              target="_blank"
              rel="noreferrer"
              className="text-lp-ink underline decoration-lp-line decoration-1 underline-offset-4 transition-colors duration-150 ease-lp-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:decoration-lp-ink"
            >
              {SHORTCUT_ACTIONS_COPY.handlerLabel}
            </a>
            <a
              href={SHORTCUT_ACTIONS_COPY.licenceUrl}
              target="_blank"
              rel="noreferrer"
              className="text-lp-ink underline decoration-lp-line decoration-1 underline-offset-4 transition-colors duration-150 ease-lp-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:decoration-lp-ink"
            >
              {SHORTCUT_ACTIONS_COPY.licenceLabel}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
