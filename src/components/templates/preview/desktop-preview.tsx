import { Loader2 } from "lucide-react";
import Image from "next/image";

import { DesktopOverlay } from "@/components/templates/preview/desktop-overlay";
import type { DesktopPreviewProps } from "@/types/components/templates";

export function DesktopPreview({ device, imageUrl, loading, showOverlay, placeholder }: DesktopPreviewProps) {
  return (
    <div
      role="img"
      aria-label={imageUrl ? `Wallpaper preview for ${device.label}` : placeholder}
      aria-busy={loading}
      className="relative h-auto max-h-full w-full max-w-full overflow-hidden rounded-[1.5%/2.4%] border-[5px] lg:border-[8px] border-neutral-950 bg-black ring-1 ring-foreground/15 [container-type:inline-size]"
      style={{ aspectRatio: `${device.pxWidth} / ${device.pxHeight}` }}
    >
      {imageUrl ? (
        <Image src={imageUrl} alt="" fill unoptimized sizes="900px" />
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
      {showOverlay ? <DesktopOverlay device={device} /> : null}
    </div>
  );
}
