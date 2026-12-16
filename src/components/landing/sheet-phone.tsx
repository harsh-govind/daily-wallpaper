import Image from "next/image";

import { DEFAULT_MODEL_ID, IPHONE_MODELS } from "@/constants/devices/iphone";
import { SHEET_HERO_COPY, SHEET_HERO_HHMM, SHEET_HERO_SLUG, SHEET_LABEL_CLASS } from "@/constants/landing/sheet";
import { dailyThumbnailPath } from "@/lib/app/routes";
import { findIphoneModel } from "@/lib/devices/iphone";
import { cn } from "@/lib/utils";
import type { SheetPhoneProps } from "@/types/landing/sheet";

export function SheetPhone({ today, yesterday }: SheetPhoneProps) {
  const device = findIphoneModel(DEFAULT_MODEL_ID) ?? IPHONE_MODELS[0];
  const frame = "aspect-[9/19.5] w-full rounded-[44px] bg-black p-2.5";
  const screen = "relative size-full overflow-hidden rounded-[35px] bg-black";

  return (
    <figure className="flex w-full flex-col items-center lg:items-end">
      <div className="relative w-[min(100%,300px)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -translate-x-[22%] translate-y-[3%] -rotate-[7deg] opacity-35"
        >
          <div className={frame}>
            <div className={screen}>
              <Image
                src={dailyThumbnailPath(SHEET_HERO_SLUG, yesterday.key)}
                alt=""
                width={device.ptWidth}
                height={device.ptHeight}
                unoptimized
                className="size-full object-cover"
              />
            </div>
          </div>
          <span className={cn(SHEET_LABEL_CLASS, "absolute top-full left-0 mt-3 text-foreground")}>
            {SHEET_HERO_COPY.ghostLabel(yesterday.dayOfYear)}
          </span>
        </div>
        <div role="img" aria-label={SHEET_HERO_COPY.phoneLabel(today.longDate)} className={cn(frame, "relative")}>
          <div className={screen}>
            <Image
              src={dailyThumbnailPath(SHEET_HERO_SLUG, today.key)}
              alt=""
              width={device.ptWidth}
              height={device.ptHeight}
              unoptimized
              priority
              className="size-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 flex flex-col items-center pt-5 text-white">
              <span className="h-6 w-[84px] rounded-full bg-black" />
              <span className="mt-4 text-[13px] font-semibold">{today.longDate}</span>
              <span className="text-[64px] leading-none font-bold tracking-[-0.04em]">
                {SHEET_HERO_HHMM}
              </span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className={cn(SHEET_LABEL_CLASS, "mt-4 text-center lg:text-right")}>{SHEET_HERO_COPY.caption}</figcaption>
    </figure>
  );
}
