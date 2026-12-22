"use client";

import Image from "next/image";
import { useState } from "react";

import { DeviceToggle } from "@/components/templates/preview/device-toggle";
import { WallpaperThumb } from "@/components/templates/preview/wallpaper-thumb";
import { Segmented } from "@/components/ui/segmented";
import { HERO_COPY, HERO_SLUGS } from "@/constants/landing/home";
import { THUMB_CLOCK } from "@/constants/wallpaper/lock-screen";
import { useLandingDevice } from "@/hooks/landing/use-landing-device";
import { templateThumbnailPath } from "@/lib/app/routes";
import type { HeroDayId, HeroDemoProps, HeroSceneProps } from "@/types/landing/home";

function PhoneScene({ day, countdown }: HeroSceneProps) {
  return (
    <div className="flex items-center justify-center">
      <div className="-mr-10 w-36 shrink-0 sm:w-40">
        <WallpaperThumb src={templateThumbnailPath(HERO_SLUGS.left, "iphone", day.key)} alt="" sizes="160px" />
      </div>
      <div className="relative z-10 w-48 shrink-0 rounded-[32px] bg-neutral-950 p-1.5 shadow-2xl ring-1 shadow-black/30 ring-white/15 sm:w-54 sm:rounded-[36px]">
        <div
          role="img"
          aria-label={HERO_COPY.phoneAlt(day.longDate)}
          className="relative aspect-[402/874] overflow-hidden rounded-[26px] bg-black [container-type:inline-size] sm:rounded-[30px]"
        >
          <Image src={templateThumbnailPath(HERO_SLUGS.main, "iphone", day.key)} alt="" fill unoptimized priority sizes="216px" />
          <span className="absolute top-[2%] left-1/2 h-[4.2%] w-[31%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/15" />
          <div className="absolute inset-x-0 top-[10%] text-center text-white [font-family:system-ui]">
            <p className="text-[5.4cqw] font-semibold">{day.longDate}</p>
            <p className="text-[23cqw] leading-none font-semibold tracking-[-0.03em]">{THUMB_CLOCK}</p>
          </div>
        </div>
      </div>
      <div className="-ml-10 w-36 shrink-0 sm:w-40">
        <WallpaperThumb src={templateThumbnailPath(HERO_SLUGS.right, "iphone", day.key, countdown)} alt="" sizes="160px" />
      </div>
    </div>
  );
}

function ComputerScene({ day, countdown }: HeroSceneProps) {
  return (
    <div className="grid w-full max-w-120 grid-cols-2 gap-3">
      <div className="col-span-2 rounded-2xl bg-neutral-950 p-1.5 shadow-2xl ring-1 shadow-black/30 ring-white/15">
        <WallpaperThumb
          src={templateThumbnailPath(HERO_SLUGS.main, "desktop", day.key)}
          alt={HERO_COPY.computerAlt(day.longDate)}
          kind="desktop"
          date={day.longDate}
          priority
          sizes="480px"
        />
      </div>
      <WallpaperThumb src={templateThumbnailPath(HERO_SLUGS.left, "desktop", day.key)} alt="" kind="desktop" sizes="240px" />
      <WallpaperThumb src={templateThumbnailPath(HERO_SLUGS.right, "desktop", day.key, countdown)} alt="" kind="desktop" sizes="240px" />
    </div>
  );
}

/** Lets people see the whole idea in one tap: change the day or the device and the wallpaper changes with it. */
export function HeroDemo({ days, countdown }: HeroDemoProps) {
  const { kind, setKind } = useLandingDevice();
  const [dayId, setDayId] = useState<HeroDayId>("today");
  const day = days.find((entry) => entry.id === dayId) ?? days[1];

  return (
    <div className="flex min-w-0 flex-col items-center gap-5 overflow-hidden rounded-3xl bg-muted px-4 py-6">
      <DeviceToggle value={kind} onValueChange={setKind} className="bg-border/70 dark:bg-secondary" />
      <div className="flex w-full items-center justify-center sm:min-h-[30rem]">
        {kind === "desktop" ? <ComputerScene day={day} countdown={countdown} /> : <PhoneScene day={day} countdown={countdown} />}
      </div>
      <Segmented
        value={dayId}
        onValueChange={setDayId}
        options={days.map((entry) => ({ value: entry.id, label: entry.label }))}
        label={HERO_COPY.demoLabel}
        className="max-w-80 bg-border/70 dark:bg-secondary"
      />
    </div>
  );
}
