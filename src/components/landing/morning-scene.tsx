import { MorningStage } from "@/components/landing/morning/morning-stage";
import { MorningStatic } from "@/components/landing/morning/morning-static";
import { DEFAULT_MODEL_ID, IPHONE_MODELS } from "@/constants/devices/iphone";
import {
  MORNING_FOOTNOTE,
  MORNING_SECTION_ID,
  MORNING_TITLE,
  MORNING_TITLE_ID,
} from "@/constants/landing/morning";
import { findIphoneModel } from "@/lib/devices/iphone";
import { morningFrames } from "@/lib/landing/morning";
import type { MorningSceneProps } from "@/types/landing/morning";

export function MorningScene({ todayKey, timeZone }: MorningSceneProps) {
  const device = findIphoneModel(DEFAULT_MODEL_ID) ?? IPHONE_MODELS[0];
  const frames = morningFrames(todayKey, device);

  return (
    <section id={MORNING_SECTION_ID} aria-labelledby={MORNING_TITLE_ID} className="py-24 lg:py-32">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <h2
          id={MORNING_TITLE_ID}
          className="max-w-[20ch] text-[clamp(32px,4vw,48px)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-lp-ink"
        >
          {MORNING_TITLE}
        </h2>
      </div>
      <MorningStatic frames={frames} device={device} />
      <MorningStage todayKey={todayKey} timeZone={timeZone} device={device} />
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-12 sm:px-6 lg:px-12">
        <p className="max-w-[60ch] text-[17px] leading-[1.55] text-pretty text-lp-ink-2">{MORNING_FOOTNOTE}</p>
      </div>
    </section>
  );
}
