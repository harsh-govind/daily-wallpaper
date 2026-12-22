import { Loader2 } from "lucide-react";
import Image from "next/image";

import { LockScreenOverlay } from "@/components/templates/preview/lock-screen-overlay";
import type { PhonePreviewProps } from "@/types/components/templates";

export function PhonePreview({ device, widgets, imageUrl, loading, showOverlay, placeholder }: PhonePreviewProps) {
  return (
    <div
      role="img"
      aria-label={imageUrl ? `Wallpaper preview for ${device.label}` : placeholder}
      aria-busy={loading}
      className="relative h-full max-h-full w-auto max-w-full overflow-hidden rounded-[13%/6%] border-[5px] lg:border-[7px] border-neutral-950 bg-black ring-1 ring-foreground/15 lg:shadow-2xl lg:shadow-black/25 [container-type:inline-size]"
      style={{ aspectRatio: `${device.pxWidth} / ${device.pxHeight}` }}
    >
      {imageUrl ? (
        <Image src={imageUrl} alt="" fill unoptimized sizes="420px" />
      ) : (
        <div className="absolute inset-0 grid place-items-center px-8 text-center text-sm text-neutral-300">
          {placeholder}
        </div>
      )}
      {loading ? (
        <div className="absolute inset-0 grid place-items-center bg-black/50">
          <Loader2 className="size-6 animate-spin text-white" />
        </div>
      ) : null}
      {showOverlay ? <LockScreenOverlay device={device} widgets={widgets} /> : null}
    </div>
  );
}
