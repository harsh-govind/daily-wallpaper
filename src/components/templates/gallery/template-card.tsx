import Link from "next/link";

import { WallpaperThumb } from "@/components/templates/preview/wallpaper-thumb";
import { GALLERY_COPY, GALLERY_THUMB_SIZES } from "@/constants/templates/gallery";
import { THUMBNAIL_QUERY } from "@/constants/templates/shared/api";
import { templateImagePath, templatePath } from "@/lib/app/routes";
import { needsCaption } from "@/lib/templates/gallery";
import type { TemplateCardProps } from "@/types/components/templates";

export function TemplateCard({ template, priority }: TemplateCardProps) {
  return (
    <Link
      href={templatePath(template.slug)}
      className="group flex flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <WallpaperThumb
        src={templateImagePath(template.slug, new URLSearchParams(THUMBNAIL_QUERY))}
        alt={GALLERY_COPY.previewAlt(template.name)}
        sizes={GALLERY_THUMB_SIZES}
        priority={priority}
        className="transition-transform duration-200 pointer-fine:group-hover:-translate-y-1"
      />
      <div className="px-1 pt-3">
        <h3 className="flex flex-wrap items-center gap-x-2 text-base leading-snug font-semibold group-hover:text-primary">
          {template.name}
          {template.isNew ? (
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
              {GALLERY_COPY.newBadge}
            </span>
          ) : null}
        </h3>
        <p className="mt-0.5 text-sm leading-snug text-pretty text-muted-foreground">{template.tagline}</p>
        <p className="mt-1.5 text-[13px] leading-snug font-medium">{needsCaption(template)}</p>
      </div>
    </Link>
  );
}
