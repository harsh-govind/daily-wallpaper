import { Loader2 } from "lucide-react";
import Image from "next/image";

import { LockScreenOverlay } from "@/components/home/phone-preview/lock-screen-overlay";
import type { PhonePreviewProps } from "@/types/components/home";

export function PhonePreview({ device, widgets, imageUrl, loading, showOverlay }: PhonePreviewProps) {
  return (
    <div
      className="relative w-full max-w-[300px] overflow-hidden rounded-[13%/6%] border-[6px] border-neutral-800 bg-black shadow-2xl [container-type:inline-size]"
      style={{ aspectRatio: `${device.pxWidth} / ${device.pxHeight}` }}
    >
      {imageUrl ? (
        <Image src={imageUrl} alt="Generated wallpaper" fill unoptimized sizes="300px" />
      ) : (
        <div className="absolute inset-0 grid place-items-center px-8 text-center text-xs text-neutral-500">
          Enter a username and hit Generate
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
