"use client";

import Image from "next/image";
import { useState } from "react";

import { WallpaperThumb } from "@/components/templates/preview/wallpaper-thumb";
import { Segmented } from "@/components/ui/segmented";
import { HERO_COPY, HERO_SLUGS } from "@/constants/landing/home";
import { THUMB_CLOCK } from "@/constants/wallpaper/lock-screen";
import { dailyThumbnailPath } from "@/lib/app/routes";
import type { HeroDayId, HeroDemoProps } from "@/types/landing/home";

/** Lets people see the whole idea in one tap: change the day and the wallpaper changes with it. */
export function HeroDemo({ days }: HeroDemoProps) {
  const [dayId, setDayId] = useState<HeroDayId>("today");
  const day = days.find((entry) => entry.id === dayId) ?? days[1];

  return (
    <div className="flex min-w-0 flex-col items-center gap-6 overflow-hidden rounded-3xl bg-muted px-4 pt-8 pb-6 sm:pt-10">
      <div className="flex items-center justify-center">
        <div className="-mr-10 w-36 shrink-0 sm:w-44">
          <WallpaperThumb src={dailyThumbnailPath(HERO_SLUGS.left, day.key)} alt="" sizes="176px" />
        </div>
        <div className="relative z-10 w-52 shrink-0 rounded-[34px] bg-neutral-950 p-1.5 shadow-2xl ring-1 shadow-black/30 ring-white/15 sm:w-60 sm:rounded-[40px]">
          <div
            role="img"
            aria-label={HERO_COPY.demoAlt(day.longDate)}
            className="relative aspect-[402/874] overflow-hidden rounded-[28px] bg-black [container-type:inline-size] sm:rounded-[34px]"
          >
            <Image src={dailyThumbnailPath(HERO_SLUGS.main, day.key)} alt="" fill unoptimized priority sizes="240px" />
            <span className="absolute top-[2%] left-1/2 h-[4.2%] w-[31%] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/15" />
            <div className="absolute inset-x-0 top-[10%] text-center text-white [font-family:system-ui]">
              <p className="text-[5.4cqw] font-semibold">{day.longDate}</p>
              <p className="text-[23cqw] leading-none font-semibold tracking-[-0.03em]">{THUMB_CLOCK}</p>
            </div>
          </div>
        </div>
        <div className="-ml-10 w-36 shrink-0 sm:w-44">
          <WallpaperThumb src={dailyThumbnailPath(HERO_SLUGS.right, day.key)} alt="" sizes="176px" />
        </div>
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
