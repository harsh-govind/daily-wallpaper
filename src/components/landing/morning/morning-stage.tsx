"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import { MorningClock } from "@/components/landing/morning/morning-clock";
import { MorningPhone } from "@/components/landing/morning/morning-phone";
import { MorningScreenChrome } from "@/components/landing/morning/morning-screen-chrome";
import { PushRing } from "@/components/landing/morning/push-ring";
import { ShortcutsBanner } from "@/components/landing/morning/shortcuts-banner";
import {
  MORNING_PHONE_LABEL,
  MORNING_STEP_INDEX,
  MORNING_STEPS,
} from "@/constants/landing/morning";
import { useClientToday } from "@/hooks/landing/use-client-today";
import { useSceneStep } from "@/hooks/landing/use-scene-step";
import { morningFrames } from "@/lib/landing/morning";
import { cn } from "@/lib/utils";
import type {
  MorningPush,
  MorningStageProps,
  PushClipStyle,
} from "@/types/landing/morning";

export function MorningStage({
  todayKey,
  timeZone,
  device,
}: MorningStageProps) {
  const localKey = useClientToday(todayKey, timeZone).todayKey;
  const frames = useMemo(
    () => morningFrames(localKey, device),
    [localKey, device],
  );
  const { rootRef, listRef, step, past, prefetch } = useSceneStep(
    MORNING_STEPS.length - 1,
  );
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const push: MorningPush = past
    ? "end"
    : step >= MORNING_STEP_INDEX.push
      ? "play"
      : "idle";
  const revealed =
    loadedSrc === frames.toSrc && step >= MORNING_STEP_INDEX.reveal;
  const clipStyle: PushClipStyle = { "--push-clip": frames.ring.clip };
  const bannerShown =
    !past &&
    step >= MORNING_STEP_INDEX.bannerFrom &&
    step <= MORNING_STEP_INDEX.bannerUntil;

  return (
    <div
      ref={rootRef}
      data-step={step}
      data-push={push}
      className="group/morning relative mx-auto grid w-full max-w-[1440px] grid-cols-1 px-4 motion-reduce:hidden sm:px-6 lg:grid-cols-12 lg:gap-x-6 lg:px-12 [@media(max-height:699.98px)]:hidden"
    >
      <ol
        ref={listRef}
        className="col-start-1 row-start-1 pt-[5svh] pb-[87svh] lg:col-span-5"
      >
        {MORNING_STEPS.map((entry, index) => (
          <li
            key={`${entry.time}-${index}`}
            data-active={index === step}
            className="group/step flex min-h-[32svh] flex-col justify-center"
          >
            <div className="max-lg:sr-only">
              <p className="font-dot-round text-[48px] leading-none font-semibold text-lp-ink-3 transition-colors duration-200 group-data-[active=true]/step:text-lp-ink">
                <time dateTime={entry.time}>{entry.time}</time>
              </p>
              <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.55] text-pretty text-lp-ink-2 transition-colors duration-200 group-data-[active=true]/step:text-lp-ink">
                {entry.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="sticky top-0 col-start-1 row-start-1 flex h-svh flex-col items-center justify-center gap-6 self-start lg:col-span-4 lg:col-start-6">
        <MorningPhone
          device={device}
          label={MORNING_PHONE_LABEL(frames.dayNumber)}
          size="stage"
        >
          <div
            className="absolute inset-0 transition-transform duration-0 group-data-[push=end]/morning:scale-[1.8] group-data-[push=play]/morning:scale-[1.8] group-data-[push=play]/morning:duration-900 group-data-[push=play]/morning:ease-lp-in-out"
            style={{ transformOrigin: frames.ring.origin }}
          >
            <div
              className="absolute inset-0 transition-transform duration-0 group-data-[push=end]/morning:scale-[calc(1/1.8)] group-data-[push=play]/morning:scale-[calc(1/1.8)] group-data-[push=play]/morning:delay-2200 group-data-[push=play]/morning:duration-700 group-data-[push=play]/morning:ease-lp-in-out"
              style={{ transformOrigin: frames.ring.origin }}
            >
              <div
                className="absolute inset-0 group-data-[push=play]/morning:push-clip"
                style={clipStyle}
              >
                <Image
                  src={frames.fromSrc}
                  alt=""
                  fill
                  unoptimized
                  sizes="402px"
                  className="object-cover"
                />
                {prefetch ? (
                  <Image
                    key={frames.toSrc}
                    src={frames.toSrc}
                    alt=""
                    fill
                    unoptimized
                    sizes="402px"
                    loading="eager"
                    data-revealed={revealed}
                    onLoad={() => setLoadedSrc(frames.toSrc)}
                    className={cn(
                      "object-cover group-data-[push=end]/morning:duration-0",
                      frames.wipe
                        ? "[mask-image:linear-gradient(#000_50%,transparent_0)] [mask-position:0_100%] [mask-repeat:no-repeat] [mask-size:100%_200%] transition-[mask-position] duration-900 ease-lp-in-out data-[revealed=true]:[mask-position:0_0]"
                        : "halftone-reveal",
                    )}
                  />
                ) : null}
              </div>
              <div className="absolute inset-0 transition-opacity duration-0 group-data-[push=end]/morning:opacity-0 group-data-[push=play]/morning:opacity-0 group-data-[push=play]/morning:duration-150 group-data-[push=play]/morning:ease-lp-out">
                <MorningScreenChrome
                  device={device}
                  dateLabel={frames.dateLabel}
                  clock={<MorningClock step={step} />}
                />
              </div>
              <div className="absolute inset-0 opacity-0 transition-opacity duration-0 group-data-[push=end]/morning:opacity-100 group-data-[push=play]/morning:opacity-100 group-data-[push=play]/morning:delay-2900 group-data-[push=play]/morning:duration-150 group-data-[push=play]/morning:ease-lp-out">
                <MorningScreenChrome
                  device={device}
                  dateLabel={frames.dateLabel}
                  clock={<MorningClock step={step} />}
                />
              </div>
            </div>
          </div>
          <ShortcutsBanner device={device} shown={bannerShown} />
          <PushRing
            ring={frames.ring}
            dayNumber={frames.dayNumber}
            device={device}
          />
        </MorningPhone>
        <div aria-hidden className="grid w-full max-w-[402px] lg:hidden">
          {MORNING_STEPS.map((entry, index) => (
            <div
              key={`${entry.time}-${index}`}
              data-active={index === step}
              className="col-start-1 row-start-1 opacity-0 transition-opacity duration-200 data-[active=true]:opacity-100"
            >
              <p className="font-dot-round text-[48px] leading-none font-semibold">
                {entry.time}
              </p>
              <p className="mt-3 text-[17px] leading-[1.55] text-pretty text-lp-ink-2">
                {entry.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
