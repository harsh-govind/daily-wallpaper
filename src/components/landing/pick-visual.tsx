"use client";

import { WallpaperThumb } from "@/components/templates/preview/wallpaper-thumb";
import { HOW_PICK_SLUGS } from "@/constants/landing/home";
import { useLandingDevice } from "@/hooks/landing/use-landing-device";
import { templateThumbnailPath } from "@/lib/app/routes";
import { cn } from "@/lib/utils";

export function PickVisual() {
  const { kind } = useLandingDevice();
  const phone = kind === "iphone";

  return (
    <div className={cn("grid w-full gap-2.5 px-6", phone ? "grid-cols-4 self-start pt-8" : "max-w-72 grid-cols-2")}>
      {HOW_PICK_SLUGS.map((slug) => (
        <WallpaperThumb key={slug} src={templateThumbnailPath(slug, kind)} alt="" kind={kind} sizes="120px" />
      ))}
    </div>
  );
}
