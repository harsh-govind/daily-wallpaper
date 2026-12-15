import { CopyLineButton } from "@/components/landing/copy-line-button";
import { NextRefresh } from "@/components/landing/next-refresh";
import { PrimaryCta } from "@/components/landing/primary-cta";
import { SECTION_IDS, SIGN_OFF_COPY } from "@/constants/landing/sections";
import { currentMinute, yearBar } from "@/lib/landing/sections";
import type { SignOffProps } from "@/types/landing/sections";

export function SignOff({ todayKey, timeZone }: SignOffProps) {
  const line = yearBar(todayKey);

  return (
    <section id={SECTION_IDS.signOff} aria-label={line} className="scroll-mt-6">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 md:py-32 lg:px-12">
        <div className="flex max-w-full items-center gap-2">
          <p className="min-w-0 font-mono text-[15px] leading-[1.5] text-lp-ink tabular-nums sm:text-[20px]">{line}</p>
          <CopyLineButton text={line} label={SIGN_OFF_COPY.copyYearBar} />
        </div>
        <NextRefresh serverMinute={currentMinute()} timeZone={timeZone} className="mt-10 md:mt-14" />
        <PrimaryCta href={SIGN_OFF_COPY.ctaHref} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}
