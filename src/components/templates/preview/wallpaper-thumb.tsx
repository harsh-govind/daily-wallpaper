import Image from "next/image";

import { THUMB_CLOCK } from "@/constants/wallpaper/lock-screen";
import { cn } from "@/lib/utils";
import type { WallpaperThumbProps } from "@/types/components/templates";

/** A small phone (or desktop) screen: the rendered wallpaper with a sample clock where iOS puts it. */
export function WallpaperThumb({ src, alt, kind = "iphone", clock = true, date, priority, sizes, className }: WallpaperThumbProps) {
  const phone = kind === "iphone";

  return (
    <div
      className={cn(
        "relative isolate w-full overflow-hidden bg-neutral-950 [container-type:inline-size]",
        phone ? "aspect-[402/874] rounded-[12%/5.5%]" : "aspect-[16/10] rounded-xl",
        className,
      )}
    >
      <Image src={src} alt={alt} fill unoptimized priority={priority} sizes={sizes} className="object-cover" />
      {phone && clock ? (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-[13%] text-center text-[21cqw] leading-none font-semibold tracking-[-0.03em] text-white mix-blend-difference [font-family:system-ui]"
        >
          {THUMB_CLOCK}
        </span>
      ) : null}
      {!phone && clock ? (
        <span aria-hidden="true" className="absolute inset-0 [font-family:system-ui]">
          <span className="absolute inset-x-0 top-0 flex h-[4.5%] items-center justify-end bg-neutral-500/35 px-[3.5%] whitespace-pre text-[1.9cqw] leading-none font-medium text-white">
            {date ? `${date}  ${THUMB_CLOCK}` : null}
          </span>
          <span className="absolute bottom-[2%] left-1/2 h-[7.5%] w-[36%] -translate-x-1/2 rounded-[1.6cqw] bg-neutral-500/35" />
        </span>
      ) : null}
      <span aria-hidden="true" className="absolute inset-0 rounded-[inherit] ring-1 ring-black/10 ring-inset dark:ring-white/15" />
    </div>
  );
}
